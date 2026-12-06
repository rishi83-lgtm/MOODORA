import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry, className = "" }) {
  if (!message) return null;
  return (
    <div className={`error-message ${className}`} role="alert">
      <AlertCircle size={19} aria-hidden="true" />
      <span>{message}</span>
      {onRetry && (
        <button type="button" className="error-retry" onClick={onRetry} aria-label="Retry">
          <RefreshCw size={17} />
        </button>
      )}
    </div>
  );
}
