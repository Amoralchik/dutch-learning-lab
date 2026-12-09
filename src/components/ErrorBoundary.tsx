import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw, Trash2 } from 'lucide-react';

interface State {
  error: Error | null;
}

/** Catches render failures so a corrupted session cannot white-screen the app. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Dutch Learning Lab crashed:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="flex min-h-screen items-center justify-center bg-bg px-4">
        <div className="w-full max-w-lg rounded-2xl border border-line bg-surface p-6 shadow-lift">
          <div className="flex items-center gap-2 text-danger">
            <AlertTriangle className="h-5 w-5" />
            <h1 className="text-base font-semibold text-ink">Something broke</h1>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Your saved progress is still in this browser. Reloading usually fixes a render error; if it
            keeps happening, the active session may be corrupted, which the reset below clears along with
            all progress.
          </p>
          <pre className="mt-3 max-h-32 overflow-auto rounded-lg border border-line bg-surface-2 p-2 text-[11px] text-muted">
            {this.state.error.message}
          </pre>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 border-2 border-ink bg-acid px-4 py-2.5 font-mono text-[12px] font-bold uppercase tracking-wide text-on-acid"
            >
              <RotateCcw className="h-4 w-4" /> Reload
            </button>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem('dll:v1:state');
                } catch {
                  /* ignore */
                }
                window.location.reload();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-danger/30 bg-danger-soft px-4 py-2.5 text-sm font-medium text-danger"
            >
              <Trash2 className="h-4 w-4" /> Clear saved data and reload
            </button>
          </div>
        </div>
      </div>
    );
  }
}
