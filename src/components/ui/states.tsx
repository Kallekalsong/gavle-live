import type { ReactNode } from 'react';
import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ message = 'Laddar…', rows = 3 }: { message?: string; rows?: number }) {
  return (
    <div className="state" role="status" aria-live="polite" aria-busy="true">
      <Loader2 className="state-icon" aria-hidden="true" style={{ animation: 'spin 0.9s linear infinite' }} />
      <p className="state-message">{message}</p>
      <div className="sr-only">{message}</div>
      {rows > 0 && (
        <div className="grid" style={{ marginTop: 'var(--space-5)' }} aria-hidden="true">
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 90 }} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Kunde inte ladda information',
  message,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="state error error-state" role="alert">
      <AlertCircle className="state-icon" style={{ color: 'var(--color-error)' }} aria-hidden="true" />
      <p className="state-title">{title}</p>
      <p className="state-message">{message ?? 'Tjänsten kanske är tillfälligt otillgänglig. Försök igen om en stund.'}</p>
      {onRetry && (
        <div className="state-action">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
            <RefreshCw size={15} aria-hidden="true" /> Försök igen
          </button>
        </div>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'Inget att visa just nu',
  message,
  action,
}: {
  title?: string;
  message?: string;
  action?: ReactNode;
}) {
  return (
    <div className="state">
      <Inbox className="state-icon" aria-hidden="true" />
      <p className="state-title">{title}</p>
      {message && <p className="state-message">{message}</p>}
      {action && <div className="state-action">{action}</div>}
    </div>
  );
}
