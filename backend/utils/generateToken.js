import jwt from "jsonwebtoken";

export function generateAccessToken(userId) {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || secret === "replace-this-with-a-long-random-secret") {
    throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
  }
  return jwt.sign({ sub: userId }, secret, { expiresIn: "15m" });
}
