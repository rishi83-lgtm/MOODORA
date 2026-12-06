import { Check, Globe, Languages, Moon } from "lucide-react";

const MUSIC_MODES = [
  { id: "hi", title: "Hindi", subtitle: "Mood-matched India picks", Icon: Languages },
  { id: "en", title: "English", subtitle: "Mood-matched global picks", Icon: Globe },
  { id: "sleep", title: "Sleep tunes", subtitle: "Mood-matched ambient picks", Icon: Moon },
];

export default function MusicModeSelector({ value, onChange }) {
  return (
    <section className="music-mode-selector glass" aria-label="Choose music language or sleep tunes">
      <div className="music-mode-heading">
        <span className="music-mode-kicker">TUNE INTO YOUR VIBE</span>
        <div>
          <h2>Choose your sound</h2>
          <p>Pick a language or let the music slow down.</p>
        </div>
      </div>
      <div className="music-mode-options" role="group" aria-label="Music options">
        {MUSIC_MODES.map(({ id, title, subtitle, Icon }) => (
          <button
            type="button"
            key={id}
            className={`music-mode-option music-mode-${id} ${value === id ? "is-selected" : ""}`}
            aria-pressed={value === id}
            onClick={() => onChange(id)}
          >
            <span className="music-mode-icon"><Icon size={18} /></span>
            <span className="music-mode-option-copy">
              <strong>{title}</strong>
              <small>{subtitle}</small>
            </span>
            <span className="music-mode-check" aria-hidden="true">
              {value === id && <Check size={14} />}
            </span>
          </button>
        ))}
      </div>
      <p className="music-mode-note">
        {value === "sleep"
          ? "Mood-matched sleep music"
          : "Mood-matched songs"}
      </p>
    </section>
  );
}
