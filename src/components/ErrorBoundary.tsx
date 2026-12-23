import { Component, type ReactNode } from 'react';

// After a redeploy, a tab opened earlier asks for asset files that no longer exist.
const STALE_BUILD = /dynamically imported module|Importing a module script failed|error loading dynamically|ChunkLoadError|MIME type/i;

export class ErrorBoundary extends Component<{ children: ReactNode; inline?: boolean }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error) {
    console.error(error);
    if (STALE_BUILD.test(error.message) && !sessionStorage.getItem('stale-reload')) {
      sessionStorage.setItem('stale-reload', '1'); // reload once, never loop
      location.reload();
    }
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div className={`grid place-items-center p-6 text-center text-white ${this.props.inline ? 'min-h-[50vh]' : 'min-h-screen bg-ink'}`}>
        <div className="max-w-md">
          <p className="font-display text-2xl font-bold">Something went wrong.</p>
          <p className="mt-3 break-words rounded-xl bg-white/5 p-3 font-mono text-xs text-soft">{error.message}</p>
          <button className="btn-lime mt-6" onClick={() => location.reload()}>Reload</button>
        </div>
      </div>
    );
  }
}
