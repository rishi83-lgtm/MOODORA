import {
  Angry3DEmoji,
  Bored3DEmoji,
  Happy3DEmoji,
  Motivated3DEmoji,
  Relaxed3DEmoji,
  Romantic3DEmoji,
  Sad3DEmoji,
  Stressed3DEmoji,
} from "./EmotionEmojis.jsx";

const EMOTION_COMPONENTS = {
  angry: Angry3DEmoji,
  bored: Bored3DEmoji,
  happy: Happy3DEmoji,
  motivated: Motivated3DEmoji,
  relaxed: Relaxed3DEmoji,
  romantic: Romantic3DEmoji,
  sad: Sad3DEmoji,
  stressed: Stressed3DEmoji,
};

export default function MoodEmoji({ mood, size = 48, className = "", label }) {
  const resolvedMood = EMOTION_COMPONENTS[mood] ? mood : "relaxed";
  const EmotionComponent = EMOTION_COMPONENTS[resolvedMood] || Relaxed3DEmoji;

  return (
    <span
      className={`mood-emoji mood-${resolvedMood} ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden={label ? undefined : "true"}
      aria-label={label}
    >
      <EmotionComponent size={size} />
    </span>
  );
}
