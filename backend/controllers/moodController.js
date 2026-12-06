import MoodHistory from "../models/MoodHistory.js";
import { MOOD_IDS } from "../utils/recommendationData.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// Requirement 11: authenticated mood selections are stored and returned through REST endpoints.
export const createMood = asyncHandler(async (req, res) => {
  const mood = typeof req.body.mood === "string" ? req.body.mood.toLowerCase() : "";
  if (!MOOD_IDS.includes(mood)) return res.status(400).json({ message: "Choose one of the available moods." });

  const entry = await MoodHistory.create({ userId: req.user.id, mood });
  return res.status(201).json({ mood: entry });
});

export const getMoodHistory = asyncHandler(async (req, res) => {
  const history = await MoodHistory.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(50).lean();
  return res.json({ history });
});
