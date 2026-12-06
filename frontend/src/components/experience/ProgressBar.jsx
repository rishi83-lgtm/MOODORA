function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export default function ProgressBar({ currentTime, duration, onSeek, disabled, isLive = false }) {
  const max = !isLive && Number.isFinite(duration) && duration > 0 ? duration : 0;

  return (
    <div className="progress-control">
      <input
        aria-label="Song progress"
        type="range"
        min="0"
        max={max || 1}
        step="0.1"
        value={Math.min(currentTime, max || 0)}
        onChange={(event) => onSeek(Number(event.target.value))}
        disabled={disabled || !max}
        style={{ "--progress": max ? `${(currentTime / max) * 100}%` : "0%" }}
      />
      <div className="progress-times">
        <span>{formatTime(currentTime)}</span>
        <span>{isLive ? "LIVE" : formatTime(duration)}</span>
      </div>
    </div>
  );
}
