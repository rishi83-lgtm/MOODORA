import { randomBytes } from "node:crypto";
import User from "../models/User.js";
import RefreshToken from "../models/RefreshToken.js";
import { hashPassword } from "../utils/passwordHash.js";
import { generateAccessToken } from "../utils/generateToken.js";
import {
  accessCookieOptions,
  clearLegacyAccessCookie,
  clearSessionCookies,
  getAccessCookieName,
  getRefreshCookieName,
  refreshCookieOptions,
} from "../utils/sessionCookies.js";
import { createRefreshToken, hashRefreshToken, refreshSessionLifetime } from "../utils/refreshTokens.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUPPORTED_LANGUAGES = new Set(["en", "hi"]);
const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  language: user.language || "en",
  createdAt: user.createdAt,
});
const requestedLanguage = (language) => (SUPPORTED_LANGUAGES.has(language) ? language : "en");

function setSessionCookies(res, userId, refreshToken, rememberMe, expiresAt) {
  clearLegacyAccessCookie(res);
  res.cookie(getAccessCookieName(), generateAccessToken(userId), accessCookieOptions(rememberMe));
  res.cookie(
    getRefreshCookieName(),
    refreshToken,
    refreshCookieOptions(rememberMe, expiresAt.getTime() - Date.now()),
  );
}

async function createSession(res, userId, rememberMe = false) {
  const { token, tokenHash } = createRefreshToken();
  const expiresAt = new Date(Date.now() + refreshSessionLifetime(rememberMe));
  await RefreshToken.create({
    user: userId,
    familyId: randomBytes(16).toString("hex"),
    tokenHash,
    expiresAt,
    rememberMe,
  });
  setSessionCookies(res, userId, token, rememberMe, expiresAt);
}

async function revokeTokenFamily(familyId, revokedAt) {
  await RefreshToken.updateMany(
    { familyId, revokedAt: null },
    { $set: { revokedAt } },
  );
}

// Requirement 11: registration persists validated users through the REST API; password hashes are never returned.
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const language = requestedLanguage(req.body.language);
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (cleanName.length < 2 || cleanName.length > 80) {
    return res.status(400).json({ message: "Name must be between 2 and 80 characters." });
  }
  if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 254) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "Password must be at least 8 characters and no more than 72 bytes." });
  }

  const existingUser = await User.findOne({ email: cleanEmail }).lean();
  if (existingUser) return res.status(409).json({ message: "An account with this email already exists." });

  const passwordHash = await hashPassword(password);
  const user = await User.create({ name: cleanName, email: cleanEmail, password: passwordHash, language });
  await createSession(res, user.id);
  return res.status(201).json({ user: publicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";
  if (!EMAIL_PATTERN.test(email) || password.length === 0) {
    return res.status(400).json({ message: "Enter your email and password." });
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Email or password is incorrect." });
  }
  user.language = requestedLanguage(req.body.language);
  if (user.isModified("language")) await user.save();
  await createSession(res, user.id, req.body.rememberMe === true);
  return res.json({ user: publicUser(user) });
});

// Refresh tokens rotate here; only their hashes are persisted in MongoDB.
export const refreshSession = asyncHandler(async (req, res) => {
  const rawToken = req.cookies[getRefreshCookieName()];
  if (!rawToken) {
    clearSessionCookies(res);
    return res.status(401).json({ message: "Your session has expired. Please sign in again." });
  }

  const now = new Date();
  const previousHash = hashRefreshToken(rawToken);
  const replacement = createRefreshToken();
  const previous = await RefreshToken.findOneAndUpdate(
    { tokenHash: previousHash, revokedAt: null, expiresAt: { $gt: now } },
    { $set: { revokedAt: now, replacedByHash: replacement.tokenHash } },
    { new: true },
  ).lean();

  if (!previous) {
    const reusedToken = await RefreshToken.findOne({ tokenHash: previousHash }).lean();
    if (reusedToken?.revokedAt) await revokeTokenFamily(reusedToken.familyId, now);
    clearSessionCookies(res);
    return res.status(401).json({ message: "Your session has expired. Please sign in again." });
  }

  const user = await User.findById(previous.user);
  if (!user) {
    await revokeTokenFamily(previous.familyId, now);
    clearSessionCookies(res);
    return res.status(401).json({ message: "Your account could not be found. Please sign in again." });
  }

  await RefreshToken.create({
    user: user.id,
    familyId: previous.familyId,
    tokenHash: replacement.tokenHash,
    expiresAt: previous.expiresAt,
    rememberMe: previous.rememberMe,
  });
  setSessionCookies(res, user.id, replacement.token, previous.rememberMe, previous.expiresAt);
  return res.json({ message: "Session refreshed." });
});

export const logout = asyncHandler(async (req, res) => {
  const rawToken = req.cookies[getRefreshCookieName()];
  if (rawToken) {
    const currentToken = await RefreshToken.findOne({ tokenHash: hashRefreshToken(rawToken) }).lean();
    if (currentToken) await revokeTokenFamily(currentToken.familyId, new Date());
  }
  clearSessionCookies(res);
  return res.json({ message: "You have been logged out." });
});

export const me = (req, res) => res.json({ user: publicUser(req.user) });
