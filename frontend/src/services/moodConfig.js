export const MOOD_OPTIONS = [
  { mood: "happy", label: "Happy", emoji: "😊", colors: ["#f59e0b", "#fb7185"] },
  { mood: "sad", label: "Sad", emoji: "😢", colors: ["#2563eb", "#8b5cf6"] },
  { mood: "angry", label: "Angry", emoji: "😡", colors: ["#ef4444", "#f97316"] },
  { mood: "relaxed", label: "Relaxed", emoji: "😌", colors: ["#10b981", "#06b6d4"] },
  { mood: "romantic", label: "Romantic", emoji: "💖", colors: ["#ec4899", "#a855f7"] },
  { mood: "stressed", label: "Stressed", emoji: "😰", colors: ["#60a5fa", "#a78bfa"] },
  { mood: "bored", label: "Bored", emoji: "🥱", colors: ["#a855f7", "#ec4899"] },
  { mood: "motivated", label: "Motivated", emoji: "🔥", colors: ["#7c3aed", "#2563eb"] },
];

export const MOOD_BY_ID = Object.fromEntries(MOOD_OPTIONS.map((option) => [option.mood, option]));
