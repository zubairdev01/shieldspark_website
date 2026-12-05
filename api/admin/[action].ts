import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 4 * 60 * 60 * 1000;

let claimedPasscode: { salt: Buffer; hash: Buffer } | null = null;

function getEnvPasscode(): string | null {
  const val = process.env.ADMIN_PASSCODE?.trim();
  return val && val.length > 0 ? val : null;
}

function getAdminAuthStatus(): { configured: boolean; source: 'env' | 'claimed' | 'unconfigured' } {
  if (getEnvPasscode()) {
    return { configured: true, source: 'env' };
  }
  if (claimedPasscode) {
    return { configured: true, source: 'claimed' };
  }
  return { configured: false, source: 'unconfigured' };
}

function constantTimeEqualsString(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');

  const sigBuf = Buffer.from(sigB64);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

async function readJsonBody(req: IncomingMessage & { body?: unknown }): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > 16 * 1024) {
      throw new Error('Payload too large');
    }
    chunks.push(buf);
  }
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

export default async function handler(
  req: IncomingMessage & { body?: unknown; query?: Record<string, string | string[]> },
  res: ServerResponse,
): Promise<void> {
  const urlPath = (req.url ?? '').split('?')[0];
  const actionFromQuery = Array.isArray(req.query?.action) ? req.query?.action[0] : req.query?.action;
  const action = actionFromQuery || urlPath.split('/').pop() || '';

  if (req.method === 'GET' && action === 'status') {
    sendJson(res, 200, getAdminAuthStatus());
    return;
  }

  if (req.method === 'GET' && action === 'verify') {
    const authHeader = String(req.headers.authorization ?? '');
    const match = /^Bearer\s+(.+)$/i.exec(authHeader);
    const token = match?.[1]?.trim() ?? '';
    if (!token || !verifyAdminToken(token)) {
      sendJson(res, 401, { valid: false });
      return;
    }
    sendJson(res, 200, { valid: true });
    return;
  }

  if (req.method === 'POST' && action === 'setup') {
    if (getAdminAuthStatus().configured) {
      sendJson(res, 409, { error: 'Admin passcode is already configured.' });
      return;
    }
    const body = await readJsonBody(req);
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      sendJson(res, 400, { error: 'Passcode must be between 8 and 128 characters.' });
      return;
    }
    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(passcode, salt, 64);
    claimedPasscode = { salt, hash };
    sendJson(res, 201, { token: signAdminToken() });
    return;
  }

  if (req.method === 'POST' && action === 'login') {
    const body = await readJsonBody(req);
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode || passcode.length > 128) {
      sendJson(res, 400, { error: 'Passcode is required.' });
      return;
    }

    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      if (!constantTimeEqualsString(passcode, envPasscode)) {
        sendJson(res, 401, { error: 'Invalid admin passcode.' });
        return;
      }
      sendJson(res, 200, { token: signAdminToken() });
      return;
    }

    if (!claimedPasscode) {
      sendJson(res, 409, { error: 'Admin passcode has not been configured yet.' });
      return;
    }

    const derived = crypto.scryptSync(passcode, claimedPasscode.salt, 64);
    if (!crypto.timingSafeEqual(derived, claimedPasscode.hash)) {
      sendJson(res, 401, { error: 'Invalid admin passcode.' });
      return;
    }

    sendJson(res, 200, { token: signAdminToken() });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
}
