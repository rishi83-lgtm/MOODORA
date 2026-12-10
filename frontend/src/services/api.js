import { API_CONFIG } from "./apiConfig.js";

const API_BASE = API_CONFIG.appBaseUrl;

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

function notifySessionExpired() {
  window.dispatchEvent(new Event("moodora:session-expired"));
}

async function sendRequest(path, { method = "GET", body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      credentials: "include",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError("Unable to reach Moodora. Check the API URL, backend availability, and CORS configuration.", 0);
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    const message = response.status >= 500
      ? "Moodora API is unavailable. Make sure the backend is running and connected to MongoDB."
      : `Moodora received an invalid response (HTTP ${response.status}).`;
    throw new ApiError(message, response.status);
  }
  // Requirement 5: HTTP failures become visible, typed errors instead of success-shaped empty data.
  if (!response.ok) {
    throw new ApiError(payload.message || "The request could not be completed.", response.status, payload.errors);
  }
  return payload;
}

let refreshInFlight = null;

// Keep refresh single-flight so simultaneous 401s rotate a cookie only once.
export async function refreshAuthSession() {
  if (!refreshInFlight) {
    refreshInFlight = sendRequest("/auth/refresh", { method: "POST" })
      .catch((error) => {
        if (error.status === 401) notifySessionExpired();
        throw error;
      })
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

function canRefreshFor(path) {
  const endpoint = path.split("?")[0];
  return !["/auth/login", "/auth/register", "/auth/logout", "/auth/refresh"].includes(endpoint);
}

// Protected API requests retry once after rotating the refresh cookie.
export async function apiRequest(path, options = {}) {
  try {
    return await sendRequest(path, options);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !canRefreshFor(path)) throw error;

    await refreshAuthSession();
    try {
      return await sendRequest(path, options);
    } catch (retryError) {
      if (retryError instanceof ApiError && retryError.status === 401) notifySessionExpired();
      throw retryError;
    }
  }
}
