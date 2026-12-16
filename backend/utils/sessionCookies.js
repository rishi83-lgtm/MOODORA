const accessCookieName = () => process.env.ACCESS_COOKIE_NAME || "moodora_access";
const refreshCookieName = () => process.env.REFRESH_COOKIE_NAME || "moodora_refresh";
const isProd = process.env.NODE_ENV === "production";

export const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  path: "/",
};

export function getAccessCookieName() {
  return accessCookieName();
}

export function getRefreshCookieName() {
  return refreshCookieName();
}

export function accessCookieOptions(rememberMe) {
  return rememberMe
    ? { ...cookieOptions, maxAge: 15 * 60 * 1000 }
    : { ...cookieOptions };
}

export function refreshCookieOptions(rememberMe, remainingLifetime) {
  return rememberMe
    ? { ...cookieOptions, maxAge: Math.max(0, remainingLifetime) }
    : { ...cookieOptions };
}

export function clearLegacyAccessCookie(res) {
  const legacyName = process.env.COOKIE_NAME;
  if (legacyName && legacyName !== accessCookieName()) {
    res.clearCookie(legacyName, cookieOptions);
  }
}

export function clearSessionCookies(res) {
  res.clearCookie(accessCookieName(), cookieOptions);
  res.clearCookie(refreshCookieName(), cookieOptions);
  clearLegacyAccessCookie(res);
}
