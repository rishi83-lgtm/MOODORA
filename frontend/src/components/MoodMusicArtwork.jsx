import MoodEmoji from "./emojis/MoodEmoji.jsx";
import SongBackground from "./SongBackground.jsx";

export default function MoodMusicArtwork({ mood, size = 54, colors, style }) {
  return (
    <div className="art song-art" style={style} aria-hidden="true">
      <SongBackground colors={colors} />
      <MoodEmoji mood={mood} size={size} />
    </div>
  );
}
