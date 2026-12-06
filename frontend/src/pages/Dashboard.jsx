import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown, Heart, Layers, RefreshCw, Sparkles } from "lucide-react";
import ActivityCard from "../components/ActivityCard.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Footer from "../components/Footer.jsx";
import Loader from "../components/Loader.jsx";
import MoodCard from "../components/MoodCard.jsx";
import MoodEmoji from "../components/emojis/MoodEmoji.jsx";
import MoodMusicArtwork from "../components/MoodMusicArtwork.jsx";
import MusicCard from "../components/MusicCard.jsx";
import Navbar from "../components/Navbar.jsx";
import ProfileDrawer from "../components/ProfileDrawer.jsx";
import QuoteCard from "../components/QuoteCard.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useMood } from "../context/MoodContext.jsx";
import { apiRequest } from "../services/api.js";
import { MoodoraFX } from "../animations.js";
import { getSongsByMood } from "../services/musicService.js";
import { normalizeLanguage } from "../services/languageConfig.js";

function DashboardContent() {
  const { user, logout, refreshSession } = useAuth();
  const musicLanguage = normalizeLanguage(user?.language);
  const navigate = useNavigate();
  const {
    moods,
    selectedMood,
    recommendations,
    history,
    loadingMoods,
    loadingSelection,
    error: moodError,
    setError: setMoodError,
    loadMoods,
    loadHistory,
  } = useMood();
  const [favorites, setFavorites] = useState([]);
  const [moodSongs, setMoodSongs] = useState([]);
  const [moodSongsLoading, setMoodSongsLoading] = useState(false);
  const [moodSongsError, setMoodSongsError] = useState("");
  const [favoritesError, setFavoritesError] = useState("");
  const [quoteError, setQuoteError] = useState("");
  const [favoritesLoading, setFavoritesLoading] = useState(true);
  const [quoteOffset, setQuoteOffset] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => MoodoraFX.init(), []);

  useEffect(() => {
    let active = true;
    if (!recommendations?.mood) {
      setMoodSongs([]);
      setMoodSongsLoading(false);
      setMoodSongsError("");
      return () => {
        active = false;
      };
    }

    setMoodSongs([]);
    setMoodSongsLoading(true);
    setMoodSongsError("");
    getSongsByMood(recommendations.mood, musicLanguage)
      .then((songs) => {
        if (active) setMoodSongs(songs);
      })
      .catch((requestError) => {
        if (active) setMoodSongsError(requestError.message);
      })
      .finally(() => {
        if (active) setMoodSongsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [recommendations?.mood, musicLanguage]);

  useEffect(() => {
    let active = true;
    apiRequest("/favorites")
      .then(({ favorites: saved }) => {
        if (active) setFavorites(saved);
      })
      .catch((requestError) => {
        if (active) setFavoritesError(requestError.message);
      })
      .finally(() => {
        if (active) setFavoritesLoading(false);
      });
    loadHistory().catch((requestError) => {
      if (active) setMoodError(requestError.message);
    });
    return () => {
      active = false;
    };
  }, [loadHistory, setMoodError]);

  useEffect(() => {
    if (recommendations?.colors?.length) {
      MoodoraFX.moodGlow(recommendations.colors[0], recommendations.colors[1]);
      MoodoraFX.replay(document.getElementById("rec"), "go");
    }
  }, [recommendations]);

  useEffect(() => MoodoraFX.stagger(".mood", 80, 150), [moods]);

  const favoriteIds = useMemo(() => new Set(favorites.map((favorite) => favorite.itemId)), [favorites]);

  const navigateTo = (section) => {
    const target = section === "home" ? "home" : section;
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectMood = (mood, cardElement) => {
    setQuoteOffset(0);
    const moodDetails = moods.find((entry) => entry.mood === mood);
    if (moodDetails) {
      if (moodDetails.colors?.length) {
        MoodoraFX.moodGlow(moodDetails.colors[0], moodDetails.colors[1]);
      }
      MoodoraFX.burst(cardElement, "✨", 8);
    }
    navigate(`/experience/?mood=${encodeURIComponent(mood)}`);
  };

  const toggleFavorite = async (item, buttonElement) => {
    setFavoritesError("");
    const saved = favorites.find((favorite) => favorite.itemId === item.itemId);
    if (!saved && (item.itemType === "song" || item.itemType === "quote")) {
      const count = favorites.filter((favorite) => favorite.itemType === item.itemType).length;
      if (count >= 3) {
        setFavoritesError(
          item.itemType === "song"
            ? "You can save up to 3 favorite songs. Remove one to add another."
            : "You can save up to 3 favorite quotes. Remove one to add another.",
        );
        return;
      }
    }
    try {
      if (saved) {
        await apiRequest(`/favorites/${saved._id}`, { method: "DELETE" });
        setFavorites((current) => current.filter((favorite) => favorite._id !== saved._id));
        MoodoraFX.beat(buttonElement);
      } else {
        const { favorite } = await apiRequest("/favorites", { method: "POST", body: item });
        setFavorites((current) => [favorite, ...current.filter((entry) => entry.itemId !== favorite.itemId)]);
        MoodoraFX.beat(buttonElement);
        MoodoraFX.burst(buttonElement, item.itemType === "song" ? "✨" : item.metadata?.emoji || "✨", 6);
      }
    } catch (requestError) {
      setFavoritesError(requestError.message);
    }
  };

  const handleLogout = async () => {
    setLogoutError("");
    setLoggingOut(true);
    try {
      await logout();
    } catch (requestError) {
      setLogoutError(requestError.message);
    } finally {
      setLoggingOut(false);
    }
  };

  const makeSong = (song) => ({
    ...song,
    emoji: recommendations?.emoji,
    colors: recommendations?.colors,
  });
  const quotes = recommendations?.quotes || [];
  const visibleQuotes = quotes.length
    ? [quotes[quoteOffset % quotes.length], quotes[(quoteOffset + 1) % quotes.length]].filter(
        (quote, index, list) => list.findIndex((entry) => entry.id === quote.id) === index,
      )
    : [];
  const moodCounts = history.reduce((counts, entry) => {
    counts[entry.mood] = (counts[entry.mood] || 0) + 1;
    return counts;
  }, {});
  const maxMoodCount = Math.max(1, ...Object.values(moodCounts));
  const moodById = new Map(moods.map((mood) => [mood.mood, mood]));

  return (
    <div className="dashboard-page">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <Navbar
        onNavigate={navigateTo}
        onLogout={handleLogout}
        onProfile={() => setDrawerOpen(true)}
        loggingOut={loggingOut}
      />

      <header className="hero" id="home">
        <span className="fl float-one" aria-hidden="true">🎧</span>
        <span className="fl float-two" aria-hidden="true">✨</span>
        <span className="fl float-three" aria-hidden="true">🌙</span>
        <span className="fl float-four" aria-hidden="true">🎶</span>
        <h1>Welcome to Moodora!</h1>
        <h2>How are you feeling today?</h2>
        <p>Your mood deserves the perfect soundtrack, words and experiences.</p>
        <button className="btn main" type="button" onClick={() => navigateTo("moods")}>
          Choose your mood <ArrowDown size={17} />
        </button>
      </header>

      {logoutError && <ErrorMessage message={logoutError} className="page-error" />}

      <section id="moods">
        <div className="mood-showcase-heading">
          <div>
            <h3 className="t">Choose the mood that feels like you</h3>
            <p className="lead">Tap a feeling to discover a soundtrack, words and activities for right now.</p>
          </div>
          <span className="mood-showcase-count"><Layers aria-hidden="true" /> 8 animated 3D moods · No external images</span>
        </div>
        {loadingMoods && <Loader label="Finding your moods..." />}
        <ErrorMessage message={moodError && !recommendations ? moodError : ""} onRetry={() => loadMoods().catch((error) => setMoodError(error.message))} />
        {!loadingMoods && moods.length > 0 && (
          <div className="moods">
            {moods.map((mood, index) => (
              <MoodCard
                key={mood.mood}
                mood={mood}
                index={index}
                selected={selectedMood === mood.mood}
                onSelect={handleSelectMood}
              />
            ))}
          </div>
        )}
      </section>

      <section id="rec" className="recommendations show">
        {loadingSelection && <Loader label="Matching recommendations to your mood..." />}
        {moodError && recommendations && <ErrorMessage message={moodError} />}
        {recommendations && !loadingSelection && (
          <>
            <div className="recbar glass" style={{ "--a": recommendations.colors[0], "--b": recommendations.colors[1] }}>
              <MoodEmoji mood={recommendations.mood} size={52} className="e" />
              <div><b>Feeling {recommendations.mood}</b><div>Here’s a little something for how you feel.</div></div>
              <Sparkles className="rec-sparkle" aria-hidden="true" />
            </div>

            <div className="sub2">
              <div>
                <h4>Music for your mood</h4>
                <p className="music-note">Listen to mood-matched songs in your personal sound space.</p>
              </div>
            </div>
            {moodSongsLoading && <Loader label={`Finding ${musicLanguage === "hi" ? "Hindi" : "English"} songs for your ${recommendations.mood} mood...`} />}
            {moodSongsError && <ErrorMessage message={moodSongsError} />}
            {!moodSongsLoading && !moodSongsError && moodSongs.length === 0 && (
              <p className="music-note">No {musicLanguage === "hi" ? "Hindi" : "English"} songs were found for this mood.</p>
            )}
            {moodSongs.length > 0 && (
              <div className="grid3">
              {moodSongs.map((song) => (
                <MusicCard
                  key={song.id}
                  song={makeSong(song)}
                  mood={recommendations.mood}
                  favorite={favoriteIds.has(song.id)}
                  onFavorite={toggleFavorite}
                />
              ))}
              </div>
            )}

            <div className="sub2">
              <div><h4>Words that match your mood</h4><p className="music-note">A small reminder for this moment.</p></div>
              <button
                className="btn ghost"
                type="button"
                onClick={() => {
                  if (quotes.length > 1) {
                    setQuoteOffset((current) => {
                      const next = Math.floor(Math.random() * quotes.length);
                      return next === current ? (next + 1) % quotes.length : next;
                    });
                    MoodoraFX.replay(document.getElementById("rec"), "goq");
                  }
                }}
                disabled={quotes.length < 2}
              >
                <RefreshCw size={16} /> Generate new quote
              </button>
            </div>
            <ErrorMessage message={quoteError} className="quote-error" />
            <div className="grid2">
              {visibleQuotes.map((quote) => (
                <QuoteCard
                  key={quote.id}
                  quote={quote}
                  mood={recommendations.mood}
                  favorite={favoriteIds.has(quote.id)}
                  onFavorite={toggleFavorite}
                  onError={setQuoteError}
                />
              ))}
            </div>

            <div className="sub2"><div><h4>Activities for you</h4><p className="music-note">Choose one small thing to make the moment yours.</p></div></div>
            <div className="grid4">
              {recommendations.activities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  mood={recommendations.mood}
                  favorite={favoriteIds.has(activity.id)}
                  onFavorite={toggleFavorite}
                />
              ))}
            </div>
          </>
        )}
        {!recommendations && !loadingSelection && !loadingMoods && (
          <div className="recommendation-prompt glass">
            <span>✨</span><p>Your recommendations will appear here after you choose a mood.</p>
          </div>
        )}
      </section>

      <section id="favorites">
        <h3 className="t"><Heart size={23} /> My Favorites</h3>
        <p className="lead">Your saved songs, quotes and activities, kept just for you.</p>
        {favoritesError && <ErrorMessage message={favoritesError} onRetry={() => {
          setFavoritesLoading(true);
          apiRequest("/favorites")
            .then(({ favorites: saved }) => { setFavorites(saved); setFavoritesError(""); })
            .catch((error) => setFavoritesError(error.message))
            .finally(() => setFavoritesLoading(false));
        }} />}
        {favoritesLoading ? <Loader label="Loading your favorites..." /> : (
          <div className="grid3 favorite-grid">
            {favorites.length === 0 && <div className="empty glass">Nothing saved yet. Tap the heart on a song or quote to keep it here. You can save up to 3 songs and 3 quotes.</div>}
            {favorites.map((favorite) => {
              const { metadata = {} } = favorite;
              return (
                <article className="favorite-card glass" key={favorite._id}>
                {favorite.itemType === "song" ? (
                  <MoodMusicArtwork mood={metadata.mood} colors={metadata.colors} style={{ "--a": metadata.colors?.[0], "--b": metadata.colors?.[1] }} />
                ) : (
                  <div className="art" style={{ "--a": metadata.colors?.[0], "--b": metadata.colors?.[1] }}>
                    {metadata.emoji || (favorite.itemType === "quote" ? "❝" : "✨")}
                  </div>
                )}
                  <div className="meta">
                    <b>{favorite.itemType === "quote" ? `“${favorite.title}”` : favorite.title}</b>
                    <span>{favorite.itemType === "song" ? metadata.artist : favorite.itemType === "quote" ? metadata.author : metadata.description}</span>
                    <small>{favorite.itemType} · {metadata.mood || "Moodora"}</small>
                  </div>
                  <button type="button" className="ic fav on" aria-label={`Remove ${favorite.itemType} from favorites`} onClick={(event) => toggleFavorite({ itemId: favorite.itemId }, event.currentTarget)}>
                    <Heart size={18} />
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section id="history">
        <h3 className="t">Mood History</h3>
        <p className="lead">A gentle look back at the feelings you have checked in with.</p>
        <div className="hist">
          <div className="chart glass" aria-label="Mood check-in counts">
            {moods.map((mood) => {
              const count = moodCounts[mood.mood] || 0;
              return (
                <div className="bar" key={mood.mood} style={{ "--a": mood.colors?.[0], "--b": mood.colors?.[1] }} title={`${mood.mood}: ${count}`}>
                  <span>{count}</span>
                  <i style={{ height: `${Math.max(count ? (count / maxMoodCount) * 70 : 3, 3)}%` }} />
                  <MoodEmoji mood={mood.mood} size={28} label={mood.mood} />
                </div>
              );
            })}
            {!moods.length && <span className="empty">Mood check-ins will appear here.</span>}
          </div>
          <div className="tl glass">
            {history.length === 0 && <div className="empty">Your mood history will appear after your first check-in.</div>}
            {history.map((entry) => {
              const mood = moodById.get(entry.mood);
              return (
                <div className="ev" key={entry._id} style={{ "--a": mood?.colors?.[0] || "#8B5CF6" }}>
                  <i className="d" />
                  <strong><MoodEmoji mood={entry.mood} size={28} /> {entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}</strong>
                  <span>{new Date(entry.createdAt).toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <ProfileDrawer
        user={user}
        moodCount={history.length}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onLogout={handleLogout}
        loggingOut={loggingOut}
        onRefreshSession={refreshSession}
      />
    </div>
  );
}

// Requirement 6: reusable components receive data/actions through props; local UI state controls tabs and drawers.
// Requirement 7: dashboard sections render conditionally inside this single protected page (no extra feature pages).
export default function Dashboard() {
  return <DashboardContent />;
}
