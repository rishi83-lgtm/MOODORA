import Recommendation from "../models/Recommendation.js";
import { MOOD_IDS } from "../utils/recommendationData.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// Requirement 11: recommendations are served by REST from the MongoDB-seeded mood collection.
export const getRecommendations = asyncHandler(async (req, res) => {
  const mood = typeof req.query.mood === "string" ? req.query.mood.toLowerCase() : "";
  if (mood && !MOOD_IDS.includes(mood)) return res.status(400).json({ message: "That mood is not supported." });

  const recommendations = mood
    ? await Recommendation.findOne({ mood }).select("-__v").lean()
    : await Recommendation.find().select("-__v").sort({ mood: 1 }).lean();
  if (mood && !recommendations) return res.status(404).json({ message: "Recommendations for this mood are not available." });
  return res.json({ recommendations });
});
