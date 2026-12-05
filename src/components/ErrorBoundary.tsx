import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button, Card, Container } from './ui';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('ShieldSpark ErrorBoundary caught error:', error, info);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-zinc-100 flex items-center justify-center p-6">
          <Container className="max-w-lg">
            <Card padding="lg" className="flex flex-col gap-5">
              <div className="flex items-center gap-3 text-rose-300">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h1 className="font-display text-xl font-bold text-white">
                  Something went wrong
                </h1>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                ShieldSpark encountered an unexpected issue while processing this request.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="self-start"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Try Again
              </Button>
            </Card>
          </Container>
        </div>
      );
    }

    return this.props.children;
  }
}
