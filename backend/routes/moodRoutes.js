import { Router } from "express";
import { createMood, getMoodHistory } from "../controllers/moodController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.use(requireAuth);
router.post("/", createMood);
router.get("/history", getMoodHistory);

export default router;
