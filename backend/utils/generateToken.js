import jwt from "jsonwebtoken";

export function generateAccessToken(userId) {
  const secret = process.env.JWT_SECRET;
  const normalizedSecret = secret?.trim();
  if (
    !normalizedSecret ||
    normalizedSecret.length < 32 ||
    normalizedSecret === "replace-this-with-a-long-random-secret"
  ) {
    throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
  }
  return jwt.sign({ sub: userId }, secret, { expiresIn: "15m" });
}
