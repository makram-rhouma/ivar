import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error) { console.error(error); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="grid min-h-screen place-items-center bg-ink p-6 text-center text-white">
        <div>
          <p className="font-display text-2xl font-bold">Something went wrong.</p>
          <button className="btn-lime mt-6" onClick={() => location.reload()}>Reload</button>
        </div>
      </div>
    );
  }
}
