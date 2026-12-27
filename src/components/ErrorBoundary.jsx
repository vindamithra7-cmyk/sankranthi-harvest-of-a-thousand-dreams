import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error.' };
  }

  componentDidCatch(error, info) {
    console.error('Game error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            padding: 24,
            background: '#fff8eb',
            color: '#2c1d11',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '3rem' }}>🌾</div>
          <h1 style={{ fontFamily: 'Fraunces, Georgia, serif' }}>Chintalapalle hit a tiny snag</h1>
          <p style={{ maxWidth: 420, color: '#6c513a' }}>{this.state.message}</p>
          <button
            className="btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload Village
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
