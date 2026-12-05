import React from 'react';
import { ArrowLeft, Calendar, Mail } from 'lucide-react';
import { Button, Card, Container, ShieldSparkLogo } from '../components/ui';

export const NotFoundPage: React.FC = () => (
  <section className="flex-1 py-16 sm:py-24 flex items-center">
    <Container>
      <Card padding="lg" className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6 py-12 sm:py-16">
        <div className="p-4 rounded-2xl bg-black border border-[#F26522]/25 shadow-[0_0_24px_-10px_rgba(242,101,34,0.3)]">
          <ShieldSparkLogo size="lg" variant="icon" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight text-[#F26522] tabular-nums">
            404
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Page not found
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 max-w-md leading-relaxed mt-1">
            The route you entered does not exist or has moved. Use the links below to return to
            ShieldSpark.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button to="/events" variant="secondary" size="md">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            Explore Events
          </Button>
          <Button to="/contact" variant="ghost" size="md">
            <Mail className="w-4 h-4" aria-hidden="true" />
            Contact Us
          </Button>
        </div>
      </Card>
    </Container>
  </section>
);
