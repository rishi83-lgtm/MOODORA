import mongoose from "mongoose";
import { MOOD_IDS } from "../utils/recommendationData.js";

// Requirement 15: recommendations are stored per mood and seeded with the reference app's content.
const recommendationSchema = new mongoose.Schema(
  {
    mood: { type: String, enum: MOOD_IDS, required: true, unique: true },
    emoji: { type: String, required: true },
    description: { type: String, required: true },
    colors: { type: [String], required: true },
    songs: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        artist: { type: String, required: true },
        listenUrl: { type: String, required: true },
      },
    ],
    quotes: [
      {
        id: { type: String, required: true },
        text: { type: String, required: true },
        author: { type: String, required: true },
      },
    ],
    activities: [
      {
        id: { type: String, required: true },
        icon: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("Recommendation", recommendationSchema);
