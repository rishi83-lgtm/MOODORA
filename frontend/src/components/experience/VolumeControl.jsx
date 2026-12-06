import { Volume1, Volume2, VolumeX } from "lucide-react";

export default function VolumeControl({ volume, muted, onChange, onToggleMute }) {
  const Icon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className="volume-control">
      <button
        className="player-icon volume-toggle"
        type="button"
        onClick={onToggleMute}
        aria-label={muted || volume === 0 ? "Unmute" : "Mute"}
      >
        <Icon size={18} />
      </button>
      <input
        aria-label="Volume"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={muted ? 0 : volume}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--volume": `${(muted ? 0 : volume) * 100}%` }}
      />
    </div>
  );
}
