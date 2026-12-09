const accessCookieName = () => process.env.ACCESS_COOKIE_NAME || "moodora_access";
const refreshCookieName = () => process.env.REFRESH_COOKIE_NAME || "moodora_refresh";

function baseCookieOptions(path) {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path,
  };
}

export function getAccessCookieName() {
  return accessCookieName();
}

export function getRefreshCookieName() {
  return refreshCookieName();
}

export function accessCookieOptions(rememberMe) {
  const options = baseCookieOptions("/");
  if (rememberMe) options.maxAge = 15 * 60 * 1000;
  return options;
}

export function refreshCookieOptions(rememberMe, remainingLifetime) {
  const options = baseCookieOptions("/api/auth");
  if (rememberMe) options.maxAge = Math.max(0, remainingLifetime);
  return options;
}

export function clearLegacyAccessCookie(res) {
  const legacyName = process.env.COOKIE_NAME;
  if (legacyName && legacyName !== accessCookieName()) {
    res.clearCookie(legacyName, baseCookieOptions("/"));
  }
}

export function clearSessionCookies(res) {
  res.clearCookie(accessCookieName(), baseCookieOptions("/"));
  res.clearCookie(refreshCookieName(), baseCookieOptions("/api/auth"));
  clearLegacyAccessCookie(res);
}
