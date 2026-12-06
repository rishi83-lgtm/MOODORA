import { ArrowLeft, ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage.jsx";
import ExperiencePlayer from "../components/experience/ExperiencePlayer.jsx";
import MoodLighting from "../components/experience/MoodLighting.jsx";
import MusicModeSelector from "../components/experience/MusicModeSelector.jsx";
import MoodEmoji from "../components/emojis/MoodEmoji.jsx";
import QuoteCarousel from "../components/experience/QuoteCarousel.jsx";
import { useMood } from "../context/MoodContext.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { apiRequest } from "../services/api.js";
import { normalizeLanguage } from "../services/languageConfig.js";
import { normalizeMusicMode } from "../services/apiConfig.js";
import { getSongsByMood, getRandomSong } from "../services/musicService.js";
import { getQuotesByMood } from "../services/quoteService.js";
import { MOOD_BY_ID, MOOD_OPTIONS } from "../services/moodConfig.js";
import "../experience.css";

export default function MoodExperience() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const mood = (searchParams.get("mood") || "").trim().toLowerCase();
  const moodOption = MOOD_BY_ID[mood];
  const { user } = useAuth();
  const language = normalizeLanguage(user?.language);
  const [musicMode, setMusicMode] = useState(() => normalizeMusicMode(language));
  const contentKey = `${mood}:${musicMode}:${language}`;
  const { selectMood } = useMood();
  const recordedMoodRef = useRef("");
  const [songs, setSongs] = useState([]);
  const [initialSong, setInitialSong] = useState(null);
  const [quotes, setQuotes] = useState([]);
  const [loadedMood, setLoadedMood] = useState("");
  const [musicError, setMusicError] = useState("");
  const [quoteServiceError, setQuoteServiceError] = useState("");
  const [moodSyncError, setMoodSyncError] = useState("");
  const [favoriteError, setFavoriteError] = useState("");
  const [actionError, setActionError] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showMoodPicker, setShowMoodPicker] = useState(false);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((favorite) => `${favorite.itemType}:${favorite.itemId}`)),
    [favorites],
  );

  useEffect(() => {
    setMusicMode(normalizeMusicMode(language));
  }, [language]);

  useEffect(() => {
    if (!moodOption) return;
    let active = true;
    setLoadedMood("");
    setMusicError("");
    setQuoteServiceError("");
    setMoodSyncError("");
    setSongs([]);
    setQuotes([]);
    setInitialSong(null);

    Promise.allSettled([getSongsByMood(mood, musicMode), getQuotesByMood(mood, language)])
      .then(async ([songResult, quoteResult]) => {
        if (!active) return;

        if (songResult.status === "fulfilled") {
          setSongs(songResult.value);
          const randomSong = await getRandomSong(mood, songResult.value, musicMode);
          if (!active) return;
          setInitialSong(randomSong);
        } else {
          setMusicError(songResult.reason.message);
        }

        if (quoteResult.status === "fulfilled") {
          setQuotes(quoteResult.value);
        } else {
          setQuoteServiceError(quoteResult.reason.message);
        }
        setLoadedMood(contentKey);
      });

    return () => {
      active = false;
    };
  }, [mood, moodOption, musicMode, language, contentKey]);

  useEffect(() => {
    if (!moodOption || recordedMoodRef.current === mood) return;
    recordedMoodRef.current = mood;
    selectMood(mood).catch((error) => setMoodSyncError(error.message));
  }, [mood, moodOption, selectMood]);

  useEffect(() => {
    let active = true;
    apiRequest("/favorites")
      .then(({ favorites: saved }) => {
        if (active) setFavorites(saved);
      })
      .catch((error) => {
        if (active) setFavoriteError(error.message);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!moodOption) {
    return (
      <div className="experience-invalid">
        <p>Choose a mood from the dashboard to start your experience.</p>
        <button className="btn main" type="button" onClick={() => navigate("/dashboard")}>Back to dashboard</button>
      </div>
    );
  }

  const toggleFavorite = async (itemType, itemId, title, metadata) => {
    setActionError("");
    const savedFavorite = favorites.find((favorite) => favorite.itemType === itemType && favorite.itemId === itemId);
    if (!savedFavorite && (itemType === "song" || itemType === "quote")) {
      const count = favorites.filter((favorite) => favorite.itemType === itemType).length;
      if (count >= 3) {
        setActionError(
          itemType === "song"
            ? "You can save up to 3 favorite songs. Remove one to add another."
            : "You can save up to 3 favorite quotes. Remove one to add another.",
        );
        return;
      }
    }
    try {
      if (savedFavorite) {
        await apiRequest(`/favorites/${savedFavorite._id}`, { method: "DELETE" });
        setFavorites((current) => current.filter((favorite) => favorite._id !== savedFavorite._id));
      } else {
        const { favorite } = await apiRequest("/favorites", {
          method: "POST",
          body: { itemType, itemId, title, metadata },
        });
        setFavorites((current) => [favorite, ...current.filter((entry) => entry.itemId !== favorite.itemId || entry.itemType !== favorite.itemType)]);
      }
    } catch (error) {
      setActionError(error.message);
    }
  };

  const onFavoriteSong = (song) => {
    const songMood = song.mood || mood;
    const songMoodOption = MOOD_BY_ID[songMood] || moodOption;
    return toggleFavorite("song", song.id, song.title, {
      artist: song.artist,
      mood: songMood,
      emoji: songMoodOption.emoji,
      colors: songMoodOption.colors,
      language: song.language || musicMode,
      listenUrl: song.listenUrl || "",
      isMock: Boolean(song.isMock),
    });
  };

  const onFavoriteQuote = (quote) => toggleFavorite("quote", quote.id, quote.text, {
    author: quote.author,
    mood,
    language: quote.language || language,
    emoji: "❝",
  });

  const changeMood = (nextMood) => {
    setShowMoodPicker(false);
    setSearchParams({ mood: nextMood });
  };

  const ready = loadedMood === contentKey;

  return (
    <main className={`mood-experience mood-${mood}`} style={{ "--mood-a": moodOption.colors[0], "--mood-b": moodOption.colors[1] }}>
      <MoodLighting mood={mood} />
      <header className="experience-nav">
        <button type="button" className="experience-brand" onClick={() => navigate("/dashboard")} aria-label="Moodora dashboard">
          <span className="experience-brand-mark">♫</span>
          <span>Moodora</span>
        </button>
        <div className="experience-nav-actions">
          <button type="button" className="experience-nav-button back-to-dashboard" onClick={() => navigate("/dashboard")}>
            <ArrowLeft size={17} /><span>Dashboard</span>
          </button>
          <div className="mood-picker-wrap">
            <button
              type="button"
              className="experience-nav-button mood-picker-trigger"
              aria-expanded={showMoodPicker}
              onClick={() => setShowMoodPicker((current) => !current)}
            >
              <MoodEmoji mood={mood} size={30} /> Change mood <ChevronDown size={16} />
            </button>
            {showMoodPicker && (
              <div className="mood-picker-menu" role="group" aria-label="Choose another mood">
                {MOOD_OPTIONS.map((option) => (
                  <button
                    type="button"
                    key={option.mood}
                    className={option.mood === mood ? "selected" : ""}
                    onClick={() => changeMood(option.mood)}
                  >
                    <MoodEmoji mood={option.mood} size={34} />{option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="experience-shell">
        <section className="experience-intro">
          <span className="experience-kicker"><Sparkles size={15} /> YOUR PERSONAL SOUND SPACE</span>
          <h1>Feel it. <span>Play it.</span></h1>
          <p>Let the music meet you where you are.</p>
          <div className="active-mood-pill">
            <MoodEmoji mood={mood} size={30} />
            <span>Feeling <strong>{moodOption.label}</strong></span>
            <i />
            <span className="mood-pill-live">
              {musicMode === "sleep" ? "SLEEP TUNES" : musicMode === "hi" ? "HINDI MIX" : "ENGLISH MIX"}
            </span>
          </div>
          {moodSyncError && <p className="experience-inline-status" role="status">Mood check-in could not be saved: {moodSyncError}</p>}
        </section>

        {musicError && <ErrorMessage message={musicError} className="experience-error" />}
        {quoteServiceError && <ErrorMessage message={quoteServiceError} className="experience-error" />}
        {actionError && <ErrorMessage message={actionError} className="experience-error" />}
        {favoriteError && <ErrorMessage message={`Favorites could not be loaded: ${favoriteError}`} className="experience-error" />}

        <div className="experience-grid">
          <section className="experience-music-column">
            <MusicModeSelector value={musicMode} onChange={setMusicMode} />
            {ready && (
              <ExperiencePlayer
                key={contentKey}
                mood={mood}
                language={musicMode}
                songs={songs}
                initialSong={initialSong}
                favoriteIds={favoriteIds}
                onFavoriteSong={onFavoriteSong}
              />
            )}
            {!ready && (
              <div className="experience-loading glass" role="status">
                <span className="player-spinner" />
                <p>Curating a soundtrack for your {mood} mood…</p>
              </div>
            )}
          </section>

          <aside className="experience-quote-column">
            {ready && !quoteServiceError ? (
              <QuoteCarousel
                quotes={quotes}
                mood={mood}
                favoriteIds={favoriteIds}
                onFavorite={onFavoriteQuote}
              />
            ) : !ready ? (
              <div className="quote-loading glass"><span className="quote-orbit">❝</span><p>A thought for this moment is on its way…</p></div>
            ) : <div className="quote-empty glass">Mood quotes are unavailable right now.</div>}
            <div className="experience-quote-note">
              <span>✦</span><p>Original Moodora sample quotes. Your mood, your moment, your pace.</p>
            </div>
          </aside>
        </div>

        <footer className="experience-footer">Moodora · Feel Your Mood. Find Your Vibe.</footer>
      </div>
    </main>
  );
}
