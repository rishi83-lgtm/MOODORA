import Favourite from "../models/Favourite.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const ITEM_TYPES = new Set(["song", "quote", "activity"]);

// Requirement 11: a favorite is always attached to the authenticated user, never a client-supplied user id.
export const createFavourite = asyncHandler(async (req, res) => {
  const { itemType, itemId, title, metadata = {} } = req.body;
  if (
    !ITEM_TYPES.has(itemType) ||
    typeof itemId !== "string" ||
    !itemId.trim() ||
    itemId.length > 120 ||
    typeof title !== "string" ||
    !title.trim() ||
    title.length > 500 ||
    !metadata ||
    typeof metadata !== "object" ||
    Array.isArray(metadata)
  ) {
    return res.status(400).json({ message: "Favorite details are invalid." });
  }

  if (itemType === "song" || itemType === "quote") {
    const existing = await Favourite.findOne({
      userId: req.user.id,
      itemType,
      itemId: itemId.trim(),
    }).select("_id");
    if (!existing) {
      const count = await Favourite.countDocuments({ userId: req.user.id, itemType });
      if (count >= 3) {
        const error = new Error(
          itemType === "song"
            ? "You can save up to 3 favorite songs. Remove one to add another."
            : "You can save up to 3 favorite quotes. Remove one to add another.",
        );
        error.status = 409;
        throw error;
      }
    }
  }

  const favorite = await Favourite.findOneAndUpdate(
    { userId: req.user.id, itemType, itemId: itemId.trim() },
    { $setOnInsert: { title: title.trim(), metadata } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );
  return res.status(201).json({ favorite });
});

export const getFavourites = asyncHandler(async (req, res) => {
  const favorites = await Favourite.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
  return res.json({ favorites });
});

export const deleteFavourite = asyncHandler(async (req, res) => {
  const favorite = await Favourite.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!favorite) return res.status(404).json({ message: "Favorite not found." });
  return res.json({ message: "Favorite removed." });
});
