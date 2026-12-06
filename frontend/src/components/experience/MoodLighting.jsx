import { MOOD_BY_ID } from "../../services/moodConfig.js";

const PARTICLES = Array.from({ length: 22 }, (_, index) => index);

export default function MoodLighting({ mood }) {
  const moodOption = MOOD_BY_ID[mood] || MOOD_BY_ID.relaxed;

  return (
    <div
      className={`mood-lighting mood-lighting-${mood}`}
      style={{ "--mood-a": moodOption.colors[0], "--mood-b": moodOption.colors[1] }}
      aria-hidden="true"
    >
      <span className="light-blob light-blob-one" />
      <span className="light-blob light-blob-two" />
      <span className="light-blob light-blob-three" />
      <div className="mood-particles">
        {PARTICLES.map((particle) => (
          <span
            className={`mood-particle ${mood === "romantic" ? "heart-particle" : ""}`}
            key={particle}
            style={{
              "--particle-index": particle,
              "--particle-left": `${(particle * 47 + 13) % 100}%`,
            }}
          >
            {mood === "romantic" ? "♡" : "·"}
          </span>
        ))}
      </div>
    </div>
  );
}
