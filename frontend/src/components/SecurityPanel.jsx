import { useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

export default function SecurityPanel({ onRefreshSession }) {
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const refreshSession = async () => {
    setRefreshing(true);
    setStatus("");
    setError("");
    try {
      await onRefreshSession();
      setStatus("Session refreshed successfully.");
    } catch (refreshError) {
      setError(refreshError.message);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <section className="security-panel" aria-label="Session security">
      <div className="security-panel-heading">
        <ShieldCheck size={19} aria-hidden="true" />
        <div>
          <strong>Security & session</strong>
          <small>Protected sign-in</small>
        </div>
      </div>
      <p>Short-lived JWT access tokens renew using rotating, HTTP-only refresh cookies. Sign-in and refresh requests are rate-limited.</p>
      <button
        className="btn main security-refresh"
        type="button"
        onClick={refreshSession}
        disabled={refreshing}
      >
        <RefreshCw size={15} className={refreshing ? "spin" : ""} />
        {refreshing ? "Refreshing..." : "Refresh session"}
      </button>
      {status && <small className="security-status" role="status">{status}</small>}
      {error && <small className="security-error" role="alert">{error}</small>}
    </section>
  );
}
