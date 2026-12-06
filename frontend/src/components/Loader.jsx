import { LoaderCircle } from "lucide-react";

export default function Loader({ label = "Loading...", fullScreen = false }) {
  return (
    <div className={`loader ${fullScreen ? "loader-screen" : ""}`} role="status" aria-live="polite">
      <LoaderCircle aria-hidden="true" className="spin" size={22} />
      <span>{label}</span>
    </div>
  );
}
