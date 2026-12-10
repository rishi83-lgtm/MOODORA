const configuredApiUrl = (import.meta.env.VITE_API_URL || "/api").trim().replace(/\/+$/, "");
const appBaseUrl = configuredApiUrl.endsWith("/api")
  ? configuredApiUrl
  : `${configuredApiUrl}/api`;

export const API_CONFIG = Object.freeze({
  appBaseUrl,
  englishMusicBaseUrl: `${appBaseUrl}/music/youtube`,
  hindiMusicBaseUrl: `${appBaseUrl}/music/youtube`,
  sleepMusicBaseUrl: `${appBaseUrl}/music/youtube`,
  quotesBaseUrl: import.meta.env.VITE_QUOTES_API_URL || "",
});

export function normalizeMusicMode(mode) {
  return mode === "hi" || mode === "sleep" ? mode : "en";
}

export function getMusicApiConfig(mode = "en") {
  const normalizedMode = normalizeMusicMode(mode);
  if (normalizedMode === "hi") {
    return { baseUrl: API_CONFIG.hindiMusicBaseUrl, provider: "custom" };
  }
  if (normalizedMode === "sleep") {
    return { baseUrl: API_CONFIG.sleepMusicBaseUrl, provider: "custom" };
  }
  return { baseUrl: API_CONFIG.englishMusicBaseUrl, provider: "custom" };
}

export function getMusicApiBaseUrl(mode = "en") {
  return getMusicApiConfig(mode).baseUrl;
}

export function serviceUrl(baseUrl, path) {
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
