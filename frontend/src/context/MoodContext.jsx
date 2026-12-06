import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../services/api.js";
import { MOOD_BY_ID } from "../services/moodConfig.js";

const MoodContext = createContext(null);

function withCanonicalMoodEmoji(recommendation) {
  const emoji = MOOD_BY_ID[recommendation.mood]?.emoji;
  return emoji ? { ...recommendation, emoji } : recommendation;
}

// Requirement 10: mood, recommendation and history state is shared through Context and React hooks.
export function MoodProvider({ children }) {
  const [moods, setMoods] = useState([]);
  const [selectedMood, setSelectedMood] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingMoods, setLoadingMoods] = useState(true);
  const [loadingSelection, setLoadingSelection] = useState(false);
  const [error, setError] = useState("");

  const loadMoods = useCallback(async () => {
    setLoadingMoods(true);
    setError("");
    try {
      const result = await apiRequest("/recommendations");
      setMoods(result.recommendations.map(withCanonicalMoodEmoji));
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setLoadingMoods(false);
    }
  }, []);

  const loadHistory = useCallback(async () => {
    const result = await apiRequest("/moods/history");
    setHistory(result.history);
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest("/recommendations")
      .then(({ recommendations: availableMoods }) => {
        if (active) setMoods(availableMoods.map(withCanonicalMoodEmoji));
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoadingMoods(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectMood = useCallback(async (mood) => {
    setSelectedMood(mood);
    setRecommendations(null);
    setLoadingSelection(true);
    setError("");
    try {
      const [result] = await Promise.all([
        apiRequest(`/recommendations?mood=${encodeURIComponent(mood)}`),
        apiRequest("/moods", { method: "POST", body: { mood } }),
      ]);
      setRecommendations(withCanonicalMoodEmoji(result.recommendations));
      await loadHistory();
      return result.recommendations;
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setLoadingSelection(false);
    }
  }, [loadHistory]);

  const value = useMemo(
    () => ({
      moods,
      selectedMood,
      recommendations,
      history,
      loadingMoods,
      loadingSelection,
      error,
      setError,
      loadMoods,
      loadHistory,
      selectMood,
    }),
    [moods, selectedMood, recommendations, history, loadingMoods, loadingSelection, error, loadMoods, loadHistory, selectMood],
  );
  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const context = useContext(MoodContext);
  if (!context) throw new Error("useMood must be used within MoodProvider.");
  return context;
}
