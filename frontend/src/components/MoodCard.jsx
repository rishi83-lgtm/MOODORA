import { useEffect, useState } from "react";
import { Check, Copy, Maximize2, Sparkles, X } from "lucide-react";
import MoodEmoji from "./emojis/MoodEmoji.jsx";

const EMOTION_DETAILS = {
  angry: "A volcanic 3D face with glowing magma cracks, rising flames and ember sparks.",
  bored: "A soft, droopy face with sleepy eyes, a yawn, floating bubbles and a tiny whirlwind.",
  happy: "A radiant pearl-gold face with prism star eyes, rainbow beams and golden sparkles.",
  motivated: "A cosmic fire vortex with a glowing spiral, orbiting gears and lightning bolts.",
  relaxed: "A peaceful glass-bubble face surrounded by soft clouds and a calm galaxy shimmer.",
  romantic: "A faceted crystal heart with a luminous pink-violet galaxy and sparkling flares.",
  sad: "A cool slate-blue stone face with glistening eyes and flowing waterfall tears.",
  stressed: "An electric storm face with wide eyes, neon arcs, sweat drops and a swirling vortex.",
};

function getComponentName(mood) {
  return `${mood.charAt(0).toUpperCase()}${mood.slice(1)}3DEmoji`;
}

export default function MoodCard({ mood, selected, onSelect, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [isInspecting, setIsInspecting] = useState(false);
  const [emojiSize, setEmojiSize] = useState(220);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    if (!isInspecting) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsInspecting(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isInspecting]);

  const updateTilt = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    setTilt({
      x: (0.5 - y) * 14,
      y: (x - 0.5) * 14,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });

  const inspectMood = () => {
    setEmojiSize(220);
    setCopyStatus("");
    setIsInspecting(true);
  };

  const copyComponent = async () => {
    const componentName = getComponentName(mood.mood);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(
        `import { ${componentName} } from "./components/emojis/EmotionEmojis.jsx";\n\n<${componentName} size={160} />`,
      );
      setCopyStatus(`Copied <${componentName} />`);
    } catch (error) {
      setCopyStatus(error.message || "Could not copy the component snippet.");
    }
  };

  return (
    <div className="mood-card-shell">
      <button
        className={`mood mood-card-button ${selected ? "on" : ""}`}
        type="button"
        style={{
          "--a": mood.colors?.[0],
          "--b": mood.colors?.[1],
          "--glare-x": `${tilt.glareX}%`,
          "--glare-y": `${tilt.glareY}%`,
          animationDelay: `${index * 0.06}s`,
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x || tilt.y ? "transform 80ms linear" : "transform 450ms ease-out",
        }}
        aria-pressed={selected}
        onClick={(event) => onSelect(mood.mood, event.currentTarget)}
        onPointerMove={updateTilt}
        onPointerLeave={resetTilt}
        onPointerUp={resetTilt}
      >
        <span className="mood-card-glare" />
        <span className="mood-card-content">
          <span className="mood-card-copy">
            <span className="mood-card-badge"><Sparkles aria-hidden="true" /></span>
            <span className="mood-card-labels">
              <strong>{mood.label || mood.mood.charAt(0).toUpperCase() + mood.mood.slice(1)}</strong>
              <small>{mood.description}</small>
            </span>
          </span>
          <span className="mood-card-art">
            <MoodEmoji mood={mood.mood} size={142} className="e" />
          </span>
        </span>
      </button>
      <button
        className="mood-card-inspect"
        type="button"
        aria-label={`Inspect ${mood.mood} 3D emotion`}
        title={`Inspect ${mood.mood} 3D emotion`}
        onClick={inspectMood}
      >
        <Maximize2 aria-hidden="true" />
      </button>

      {isInspecting && (
        <div className="mood-inspector-backdrop" onClick={() => setIsInspecting(false)}>
          <section
            className="mood-inspector"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`mood-inspector-title-${mood.mood}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="mood-inspector-close"
              type="button"
              aria-label="Close 3D emotion preview"
              onClick={() => setIsInspecting(false)}
            >
              <X aria-hidden="true" />
            </button>
            <span className="mood-inspector-kicker"><Sparkles aria-hidden="true" /> Interactive 3D Preview</span>
            <h2 id={`mood-inspector-title-${mood.mood}`}>
              {mood.label || mood.mood.charAt(0).toUpperCase() + mood.mood.slice(1)}
            </h2>
            <p className="mood-inspector-subtitle">{mood.description}</p>
            <div className="mood-inspector-art" style={{ "--a": mood.colors?.[0], "--b": mood.colors?.[1] }}>
              <MoodEmoji mood={mood.mood} size={emojiSize} />
            </div>
            <label className="mood-inspector-size">
              <span>Size</span>
              <input
                type="range"
                min="120"
                max="260"
                value={emojiSize}
                onChange={(event) => setEmojiSize(Number(event.target.value))}
              />
              <output>{emojiSize}px</output>
            </label>
            <p className="mood-inspector-description">
              {EMOTION_DETAILS[mood.mood] || "An animated 3D emotion illustration made with SVG."}
            </p>
            <button className="mood-inspector-copy" type="button" onClick={copyComponent}>
              {copyStatus.startsWith("Copied") ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span>{copyStatus.startsWith("Copied") ? copyStatus : `Copy <${getComponentName(mood.mood)} /> JSX`}</span>
            </button>
            <p className="mood-inspector-status" role="status">{copyStatus}</p>
          </section>
        </div>
      )}
    </div>
  );
}
