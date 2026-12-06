import { Heart } from "lucide-react";

export default function ActivityCard({ activity, mood, favorite, onFavorite }) {
  const item = {
    itemType: "activity",
    itemId: activity.id,
    title: activity.title,
    metadata: { description: activity.description, mood, emoji: activity.icon },
  };
  return (
    <article className="act glass">
      <span className="e" aria-hidden="true">{activity.icon}</span>
      <strong>{activity.title}</strong>
      <span>{activity.description}</span>
      <button
        type="button"
        className={`ic fav ${favorite ? "on" : ""}`}
        aria-label={favorite ? `Remove ${activity.title} from favorites` : `Add ${activity.title} to favorites`}
        aria-pressed={favorite}
        onClick={(event) => onFavorite(item, event.currentTarget)}
      >
        <Heart size={18} />
      </button>
    </article>
  );
}
