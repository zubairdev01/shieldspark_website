import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button, Card, Container, SectionHeading } from '../ui';

export interface PageScaffoldProps {
  sectionName: string;
  title: string;
  description: string;
  nextRoute?: {
    label: string;
    to: string;
  };
}

export const PageScaffold: React.FC<PageScaffoldProps> = ({
  sectionName,
  title,
  description,
  nextRoute,
}) => {
  return (
    <section className="flex-1 py-14 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          as="h1"
          eyebrow={`ShieldSpark · ${sectionName}`}
          title={title}
          description={description}
        />

        <Card padding="lg" className="min-h-[280px] flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2 className="font-display text-lg font-semibold text-white">
              Section Placeholder
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              The {title} page is routed and ready for content. Add community modules, cards,
              or interactive blocks here using the ShieldSpark design system.
            </p>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <Button to="/" variant="secondary" size="sm">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
            {nextRoute && (
              <Button to={nextRoute.to} variant="ghost" size="sm">
                {nextRoute.label}
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </Container>
    </section>
  );
};
