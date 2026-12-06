import { createHash, randomBytes } from "node:crypto";

export function createRefreshToken() {
  const token = randomBytes(32).toString("hex");
  return { token, tokenHash: hashRefreshToken(token) };
}

export function hashRefreshToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function refreshSessionLifetime(rememberMe) {
  return rememberMe ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;
}
