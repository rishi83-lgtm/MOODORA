import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from "lucide-react";

export default function MusicControls({
  isPlaying,
  isLoading,
  shuffle,
  repeat,
  onPlayPause,
  onPrevious,
  onNext,
  onToggleShuffle,
  onToggleRepeat,
  disabled,
}) {
  return (
    <div className="experience-controls" aria-label="Music controls">
      <button
        className={`player-icon ${shuffle ? "active" : ""}`}
        type="button"
        aria-label={`Shuffle ${shuffle ? "on" : "off"}`}
        aria-pressed={shuffle}
        onClick={onToggleShuffle}
      >
        <Shuffle size={18} />
      </button>
      <button className="player-icon" type="button" aria-label="Previous song" onClick={onPrevious} disabled={disabled}>
        <SkipBack size={20} />
      </button>
      <button
        className="player-primary"
        type="button"
        aria-label={isPlaying ? "Pause" : "Play"}
        onClick={onPlayPause}
        disabled={disabled || isLoading}
      >
        {isLoading ? <span className="player-spinner" /> : isPlaying ? <Pause size={23} fill="currentColor" /> : <Play size={23} fill="currentColor" />}
      </button>
      <button className="player-icon" type="button" aria-label="Next song" onClick={onNext} disabled={disabled}>
        <SkipForward size={20} />
      </button>
      <button
        className={`player-icon ${repeat ? "active" : ""}`}
        type="button"
        aria-label={`Repeat ${repeat ? "on" : "off"}`}
        aria-pressed={repeat}
        onClick={onToggleRepeat}
      >
        <Repeat size={18} />
      </button>
    </div>
  );
}
