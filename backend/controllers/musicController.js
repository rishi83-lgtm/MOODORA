import { asyncHandler } from "../utils/asyncHandler.js";

const MOOD_QUERIES = {
  en: {
    happy: "uplifting happy pop songs",
    sad: "sad emotional acoustic songs",
    angry: "energetic rock music",
    relaxed: "calm relaxing acoustic music",
    romantic: "romantic love songs",
    stressed: "peaceful calming ambient music",
    bored: "fun upbeat dance pop music",
    motivated: "motivational workout music",
  },
  hi: {
    happy: "Hindi upbeat happy songs",
    sad: "Hindi emotional sad songs",
    angry: "Hindi energetic rock songs",
    relaxed: "Hindi peaceful acoustic songs",
    romantic: "Hindi romantic love songs",
    stressed: "Hindi calming meditation music",
    bored: "Hindi upbeat dance songs",
    motivated: "Hindi motivational songs",
  },
  sleep: {
    happy: "soft sleep music gentle peaceful",
    sad: "deep calming sleep music soft rain",
    angry: "slow relaxing sleep music no energy",
    relaxed: "deep peaceful ambient sleep music",
    romantic: "soft romantic ambient sleep music",
    stressed: "sleep music for anxiety stress relief",
    bored: "gentle ambient sleep music",
    motivated: "quiet reflective sleep ambient music",
  },
};

const HINDI_MARKERS = /[\u0900-\u097f]|\b(?:hindi|bollywood|hindustani)\b/i;

function getApiKey() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    const error = new Error("YOUTUBE_API_KEY is not configured in backend/.env.");
    error.status = 503;
    throw error;
  }
  return apiKey;
}

function getLanguageCode(languageTag) {
  return typeof languageTag === "string"
    ? languageTag.split(/[-_]/, 1)[0].toLowerCase()
    : "";
}

function matchesLanguage(video, language) {
  if (language === "sleep") return true;

  const snippet = video?.snippet || {};
  const titleAndChannel = `${snippet.title || ""} ${snippet.channelTitle || ""}`;
  const hasHindiMarkers = HINDI_MARKERS.test(titleAndChannel);
  const audioLanguage = getLanguageCode(snippet.defaultAudioLanguage);
  const defaultLanguage = getLanguageCode(snippet.defaultLanguage);

  if (audioLanguage === "en" || audioLanguage === "hi") {
    return audioLanguage === language && (language !== "en" || !hasHindiMarkers);
  }
  if (defaultLanguage === "en" || defaultLanguage === "hi") {
    if (language === "en") return defaultLanguage === "en" && !hasHindiMarkers;
    return defaultLanguage === "hi" || hasHindiMarkers;
  }
  if (audioLanguage || defaultLanguage) return false;
  return language === "hi" ? hasHindiMarkers : !hasHindiMarkers;
}

function durationToSeconds(duration) {
  if (!duration) return 0;
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  return Number(match[1] || 0) * 3600 + Number(match[2] || 0) * 60 + Number(match[3] || 0);
}

async function youtubeRequest(path, params) {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  url.searchParams.set("key", getApiKey());
  Object.entries(params).forEach(([name, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(name, String(value));
  });

  const response = await fetch(url);
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload?.error?.message || `YouTube API request failed (HTTP ${response.status}).`);
    error.status = 502;
    throw error;
  }
  return payload;
}

async function searchYoutube(query, mood, language) {
  const search = await youtubeRequest("search", {
    part: "snippet",
    q: query,
    type: "video",
    videoEmbeddable: "true",
    videoSyndicated: "true",
    videoCategoryId: "10",
    maxResults: 25,
    safeSearch: "strict",
    regionCode: language === "hi" ? "IN" : "US",
    relevanceLanguage: language === "hi" ? "hi" : "en",
  });

  const items = search.items || [];
  const ids = items.map((item) => item.id?.videoId).filter(Boolean);
  if (!ids.length) return [];

  const details = await youtubeRequest("videos", {
    part: "snippet,contentDetails,status",
    id: ids.join(","),
  });
  const detailsById = new Map((details.items || []).map((item) => [item.id, item]));

  return items.flatMap((item) => {
    const id = item.id?.videoId;
    const video = detailsById.get(id);
    if (!id || video?.status?.embeddable !== true || !matchesLanguage(video, language)) return [];

    return [{
      id,
      title: video.snippet?.title || item.snippet?.title || "YouTube music",
      artist: video.snippet?.channelTitle || item.snippet?.channelTitle || "YouTube",
      artwork: video.snippet?.thumbnails?.medium?.url || item.snippet?.thumbnails?.medium?.url || "",
      audioUrl: "",
      listenUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`,
      mood,
      language,
      duration: durationToSeconds(video.contentDetails?.duration),
      isMock: false,
    }];
  });
}

function getRequestedMode(req) {
  if (req.query.mode === "sleep") return "sleep";
  return req.query.language === "hi" ? "hi" : "en";
}

export const getSongsByMood = asyncHandler(async (req, res) => {
  const mood = String(req.params.mood || "").trim().toLowerCase();
  const mode = getRequestedMode(req);
  const baseQuery = MOOD_QUERIES[mode][mood];
  if (!baseQuery) return res.status(400).json({ message: "That mood is not supported." });

  const language = mode === "sleep" ? "sleep" : mode;
  const query = mode === "en" ? `English ${baseQuery} official music` : baseQuery;
  const songs = await searchYoutube(query, mood, language);
  return res.json({ songs });
});

export const searchSongs = asyncHandler(async (req, res) => {
  const query = String(req.query.search || "").trim();
  if (!query) return res.status(400).json({ message: "A search term is required." });
  const mode = getRequestedMode(req);
  const language = mode === "sleep" ? "sleep" : mode;
  const songs = await searchYoutube(query, "happy", language);
  return res.json({ songs });
});

export const getSongDetails = asyncHandler(async (req, res) => {
  const id = String(req.params.id || "").trim();
  if (!id) return res.status(400).json({ message: "A YouTube video ID is required." });
  const mode = req.query.mode === "sleep" ? "sleep" : req.query.mode === "hi" ? "hi" : "en";

  const payload = await youtubeRequest("videos", {
    part: "snippet,contentDetails,status",
    id,
  });
  const video = (payload.items || []).find((item) => item.id === id);
  if (!video) return res.status(404).json({ message: "YouTube video was not found." });
  if (video.status?.embeddable !== true) {
    return res.status(422).json({ message: "This YouTube video does not allow embedded playback." });
  }

  return res.json({
    song: {
      id,
      title: video.snippet?.title || "YouTube music",
      artist: video.snippet?.channelTitle || "YouTube",
      artwork: video.snippet?.thumbnails?.medium?.url || "",
      audioUrl: "",
      listenUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`,
      mood: "relaxed",
      language: mode,
      duration: durationToSeconds(video.contentDetails?.duration),
      isMock: false,
    },
  });
});
