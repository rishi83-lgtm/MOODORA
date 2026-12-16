import { getMusicApiConfig, normalizeMusicMode, serviceUrl } from "./apiConfig.js";

function normalizeMood(mood) {
  return typeof mood === "string" ? mood.trim().toLowerCase() : "";
}

function shuffleSongs(songs) {
  const shuffled = [...songs];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

async function requestJson(url, label) {
  const response = await fetch(url, { credentials: "include" });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.message || `${label} request failed (HTTP ${response.status}).`);
  }
  return payload;
}

async function requestCustomSongs(baseUrl, path) {
  const payload = await requestJson(serviceUrl(baseUrl, path), "Music service");
  if (!Array.isArray(payload.songs)) throw new Error("Music service returned an invalid songs list.");
  return shuffleSongs(payload.songs);
}

async function getSongsFromMode(mood, mode) {
  const config = getMusicApiConfig(mode);
  const language = mode === "sleep" ? "sleep" : mode;
  const separator = config.baseUrl.includes("?") ? "&" : "?";
  return requestCustomSongs(
    config.baseUrl,
    `moods/${encodeURIComponent(mood)}/songs${separator}language=${encodeURIComponent(language)}&mode=${encodeURIComponent(mode)}`,
  );
}

export async function getSongsByMood(mood, mode = "en") {
  const normalizedMood = normalizeMood(mood);
  if (!normalizedMood) return [];
  return getSongsFromMode(normalizedMood, normalizeMusicMode(mode));
}

export async function getRandomSong(mood, availableSongs, mode = "en") {
  const songs = availableSongs || await getSongsByMood(mood, mode);
  if (!songs.length) return null;
  return songs[Math.floor(Math.random() * songs.length)];
}

export async function getNextSong(mood, currentSongId, mode = "en") {
  const songs = await getSongsByMood(mood, mode);
  const alternatives = songs.filter((song) => song.id !== currentSongId);
  const choices = alternatives.length ? alternatives : songs;
  if (!choices.length) return null;
  return choices[Math.floor(Math.random() * choices.length)];
}

export async function searchSongs(query, mode = "en") {
  const normalizedMode = normalizeMusicMode(mode);
  const search = String(query || "").trim();
  if (!search) return [];
  const config = getMusicApiConfig(normalizedMode);
  return requestCustomSongs(
    config.baseUrl,
    `songs?search=${encodeURIComponent(search)}&language=${encodeURIComponent(normalizedMode)}&mode=${encodeURIComponent(normalizedMode)}`,
  );
}

export async function getSongDetails(songId, mode = "en") {
  const normalizedMode = normalizeMusicMode(mode);
  const config = getMusicApiConfig(normalizedMode);
  const payload = await requestJson(
    serviceUrl(config.baseUrl, `songs/${encodeURIComponent(songId)}?mode=${encodeURIComponent(normalizedMode)}`),
    "Music service",
  );
  if (!payload.song) throw new Error("Music service returned an invalid song.");
  return payload.song;
}
