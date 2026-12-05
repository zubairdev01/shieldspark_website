import React from 'react';
import { Loader2 } from 'lucide-react';
import { Card, Container } from './index';

export const PageLoader: React.FC = () => (
  <section
    role="status"
    aria-live="polite"
    aria-label="Loading page content"
    className="flex-1 py-16 sm:py-24"
  >
    <Container className="flex flex-col gap-8">
      <div className="flex items-center gap-3 text-zinc-300">
        <Loader2 className="w-5 h-5 animate-spin text-[#F26522] shrink-0" aria-hidden="true" />
        <span className="text-sm font-medium">Loading section...</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <Card key={item} padding="lg" className="h-44 flex flex-col justify-between animate-pulse">
            <div className="flex flex-col gap-3">
              <div className="h-3 w-24 rounded bg-[#F26522]/15" />
              <div className="h-5 w-3/4 rounded bg-white/10" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-3 w-full rounded bg-white/10" />
              <div className="h-3 w-5/6 rounded bg-white/5" />
            </div>
          </Card>
        ))}
      </div>
    </Container>
  </section>
);
