import React from 'react';
import { CONTACT } from '../data/partnershipData';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Wire to Sentry / observability endpoint in production
    console.error('[AppErrorBoundary]', error, info?.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback" role="alert">
          <h1>Something went wrong</h1>
          <p>Please reload the page or contact us directly on WhatsApp.</p>
          <div>
            <a
              className="btn"
              href={CONTACT.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
