import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const QUOTE_ROTATION_MS = 15000;
const randomQuoteIndex = (count, excludedIndex = -1) => {
  const candidates = Array.from({ length: count }, (_, quoteIndex) => quoteIndex)
    .filter((quoteIndex) => quoteIndex !== excludedIndex);
  return candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : 0;
};

export default function QuoteCarousel({ quotes, mood, favoriteIds, onFavorite }) {
  const safeQuotes = quotes || [];
  const [index, setIndex] = useState(() => randomQuoteIndex(safeQuotes.length));
  const historyRef = useRef([index]);
  const cursorRef = useRef(0);
  const quoteSetRef = useRef({ mood, quotes: safeQuotes });
  const quote = safeQuotes[index];
  const isFavorite = quote ? favoriteIds.has(`quote:${quote.id}`) : false;

  useEffect(() => {
    if (quoteSetRef.current.mood === mood && quoteSetRef.current.quotes === safeQuotes) return;
    quoteSetRef.current = { mood, quotes: safeQuotes };
    const nextIndex = randomQuoteIndex(safeQuotes.length);
    historyRef.current = [nextIndex];
    cursorRef.current = 0;
    setIndex(nextIndex);
  }, [mood, safeQuotes]);

  const nextQuote = useCallback(() => {
    if (safeQuotes.length < 2) return;
    const nextIndex = randomQuoteIndex(safeQuotes.length, index);
    historyRef.current = [...historyRef.current.slice(0, cursorRef.current + 1), nextIndex];
    cursorRef.current = historyRef.current.length - 1;
    setIndex(nextIndex);
  }, [index, safeQuotes]);

  const previousQuote = useCallback(() => {
    if (safeQuotes.length < 2) return;
    if (cursorRef.current > 0) {
      cursorRef.current -= 1;
      setIndex(historyRef.current[cursorRef.current]);
      return;
    }
    const previousIndex = randomQuoteIndex(safeQuotes.length, index);
    historyRef.current = [previousIndex, index];
    cursorRef.current = 0;
    setIndex(previousIndex);
  }, [index, safeQuotes.length]);

  useEffect(() => {
    if (safeQuotes.length < 2) return undefined;
    const timer = window.setInterval(nextQuote, QUOTE_ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [nextQuote, safeQuotes.length]);

  if (!quote) {
    return <div className="quote-empty">Mood quotes are unavailable right now.</div>;
  }

  return (
    <article className="experience-quote glass">
      <div className="quote-card-heading">
        <span className="quote-label"><span>✦</span> A thought for this moment</span>
        <span className="quote-mood">{mood}</span>
      </div>
      <div className="quote-content" key={quote.id} aria-live="polite">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>{quote.text}</blockquote>
        <p className="quote-author">— {quote.author}</p>
      </div>
      <div className="quote-card-actions">
        <div className="quote-navigation">
          <button type="button" className="player-icon" aria-label="Previous quote" onClick={previousQuote} disabled={safeQuotes.length < 2}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" className="player-icon" aria-label="Next quote" onClick={nextQuote} disabled={safeQuotes.length < 2}>
            <ChevronRight size={20} />
          </button>
        </div>
        <button
          type="button"
          className={`quote-favorite ${isFavorite ? "active" : ""}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Remove quote from favorites" : "Add quote to favorites"}
          onClick={() => onFavorite(quote)}
        >
          <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
          <span>{isFavorite ? "Saved" : "Save quote"}</span>
        </button>
      </div>
      <div className="quote-timer" aria-hidden="true"><span /></div>
    </article>
  );
}
