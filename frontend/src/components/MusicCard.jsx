import { Heart } from "lucide-react";
import MoodMusicArtwork from "./MoodMusicArtwork.jsx";

export default function MusicCard({ song, mood, favorite, onFavorite }) {
  const item = {
    itemType: "song",
    itemId: song.id,
    title: song.title,
    metadata: { artist: song.artist, mood, emoji: song.emoji, listenUrl: song.listenUrl, colors: song.colors },
  };
  return (
    <article className="song glass" style={{ "--a": song.colors?.[0], "--b": song.colors?.[1] }}>
      <MoodMusicArtwork mood={mood} colors={song.colors} />
      <div className="meta">
        <b>{song.title}</b>
        <span>{song.artist}</span>
      </div>
      <button
        type="button"
        className={`ic fav ${favorite ? "on" : ""}`}
        aria-label={favorite ? `Remove ${song.title} from favorites` : `Add ${song.title} to favorites`}
        aria-pressed={favorite}
        onClick={(event) => onFavorite(item, event.currentTarget)}
      >
        <Heart size={19} />
      </button>
    </article>
  );
}
