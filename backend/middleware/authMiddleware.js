import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getAccessCookieName } from "../utils/sessionCookies.js";

// Short-lived access JWTs in HTTP-only cookies protect user-specific API routes.
export const requireAuth = asyncHandler(async (req, res, next) => {
  const token = req.cookies[getAccessCookieName()];
  if (!token) return res.status(401).json({ message: "Please sign in to continue." });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Your session has expired. Please sign in again." });
  }

  const user = await User.findById(payload.sub);
  if (!user) return res.status(401).json({ message: "Your account could not be found. Please sign in again." });
  req.user = user;
  return next();
});
