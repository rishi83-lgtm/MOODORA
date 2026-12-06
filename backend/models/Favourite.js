import mongoose from "mongoose";

// Requirement 15: favorites keep a small display snapshot and are unique per user/item.
const favouriteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    itemType: { type: String, enum: ["song", "quote", "activity"], required: true },
    itemId: { type: String, required: true, trim: true, maxlength: 120 },
    title: { type: String, required: true, trim: true, maxlength: 500 },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

favouriteSchema.index({ userId: 1, itemType: 1, itemId: 1 }, { unique: true });
export default mongoose.model("Favourite", favouriteSchema);
