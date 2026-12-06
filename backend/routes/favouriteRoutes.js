import { Router } from "express";
import { createFavourite, deleteFavourite, getFavourites } from "../controllers/favouriteController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.use(requireAuth);
router.post("/", createFavourite);
router.get("/", getFavourites);
router.delete("/:id", deleteFavourite);

export default router;
