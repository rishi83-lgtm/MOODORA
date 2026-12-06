import { Check, Copy, Heart } from "lucide-react";
import { useState } from "react";

export default function QuoteCard({ quote, mood, favorite, onFavorite, onError }) {
  const [copied, setCopied] = useState(false);
  const item = {
    itemType: "quote",
    itemId: quote.id,
    title: quote.text,
    metadata: { author: quote.author, mood, emoji: "❝" },
  };

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(`“${quote.text}” — ${quote.author}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onError("Your browser did not allow clipboard access. You can select and copy the quote.");
    }
  };

  return (
    <article className="quote glass">
      <p>“{quote.text}”</p>
      <div className="by">
        <span>{quote.author}</span>
        <span className="quote-actions">
          <button type="button" className="ic" aria-label="Copy quote" onClick={copyQuote} title="Copy quote">
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <button
            type="button"
            className={`ic fav ${favorite ? "on" : ""}`}
            aria-label={favorite ? "Remove quote from favorites" : "Add quote to favorites"}
            aria-pressed={favorite}
            onClick={(event) => onFavorite(item, event.currentTarget)}
          >
            <Heart size={18} />
          </button>
        </span>
      </div>
    </article>
  );
}
