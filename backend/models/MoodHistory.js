import mongoose from "mongoose";
import { MOOD_IDS } from "../utils/recommendationData.js";

// Requirement 15: each mood event is scoped to its authenticated owner.
const moodHistorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mood: { type: String, enum: MOOD_IDS, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

moodHistorySchema.index({ userId: 1, createdAt: -1 });
export default mongoose.model("MoodHistory", moodHistorySchema);
