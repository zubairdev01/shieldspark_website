import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 4 * 60 * 60 * 1000;

interface ClaimedHash {
  salt: Buffer;
  hash: Buffer;
}

let claimedPasscode: ClaimedHash | null = null;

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

async function createApp(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/admin/status', (_req: Request, res: Response) => {
    res.json(getAdminAuthStatus());
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const status = getAdminAuthStatus();
    if (status.configured) {
      res.status(409).json({ error: 'Admin passcode is already configured.' });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({ error: 'Passcode must be between 8 and 128 characters.' });
      return;
    }

    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(passcode, salt, 64);
    claimedPasscode = { salt, hash };

    res.status(201).json({ token: signAdminToken() });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode || passcode.length > 128) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }

    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      if (!constantTimeEqualsString(passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid admin passcode.' });
        return;
      }
      res.json({ token: signAdminToken() });
      return;
    }

    if (!claimedPasscode) {
      res.status(409).json({ error: 'Admin passcode has not been configured yet.' });
      return;
    }

    const derived = crypto.scryptSync(passcode, claimedPasscode.salt, 64);
    if (!crypto.timingSafeEqual(derived, claimedPasscode.hash)) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }

    res.json({ token: signAdminToken() });
  });

  app.get('/api/admin/verify', (req: Request, res: Response) => {
    const authHeader = req.header('authorization') ?? '';
    const match = /^Bearer\s+(.+)$/i.exec(authHeader);
    const token = match?.[1]?.trim() ?? '';
    if (!token || !verifyAdminToken(token)) {
      res.status(401).json({ valid: false });
      return;
    }
    res.json({ valid: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ShieldSpark server running on http://0.0.0.0:${PORT}`);
  });
}

void createApp();
