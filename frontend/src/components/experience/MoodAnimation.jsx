import { MOOD_BY_ID } from "../../services/moodConfig.js";
import MoodEmoji from "../emojis/MoodEmoji.jsx";
import MoodAnimationCanvas from "./MoodAnimationCanvas.jsx";

const MOOD_MOTION_COPY = {
  happy: "Let the lightness in.",
  sad: "Make room for a slower rhythm.",
  angry: "Feel the energy. Find your balance.",
  relaxed: "Stay close to the quiet.",
  romantic: "Let warmth move around you.",
  stressed: "One breath at a time.",
  bored: "Follow a new spark.",
  motivated: "Keep your momentum glowing.",
};

export default function MoodAnimation({ mood }) {
  const moodOption = MOOD_BY_ID[mood] || MOOD_BY_ID.relaxed;

  return (
    <section
      className={`mood-animation mood-animation-${mood} glass`}
      aria-label={`${moodOption.label} mood animation`}
      style={{ "--mood-a": moodOption.colors[0], "--mood-b": moodOption.colors[1] }}
    >
      <div className="mood-animation-visual" aria-hidden="true">
        <span className="scene-glow" />
        <MoodAnimationCanvas mood={mood} />
        <span className="scene-orbit scene-orbit-one"><i /></span>
        <span className="scene-orbit scene-orbit-two"><i /></span>
        <span className="scene-orbit scene-orbit-three" />
        <div className="scene-core"><MoodEmoji mood={mood} size={106} /></div>
      </div>
      <div className="mood-animation-copy">
        <span className="eyebrow">YOUR MOOD, IN MOTION</span>
        <h2>{moodOption.label}</h2>
        <p>{MOOD_MOTION_COPY[mood] || MOOD_MOTION_COPY.relaxed}</p>
        <span className="mood-animation-status"><i /> A little space just for this feeling</span>
      </div>
    </section>
  );
}
