import Recommendation from "../models/Recommendation.js";
import { RECOMMENDATION_DATA } from "./recommendationData.js";

export async function seedRecommendations() {
  await Recommendation.bulkWrite(
    RECOMMENDATION_DATA.map((recommendation) => ({
      updateOne: {
        filter: { mood: recommendation.mood },
        update: { $set: recommendation },
        upsert: true,
      },
    })),
  );
}
