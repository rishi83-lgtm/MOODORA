import { Router } from "express";
import { getSongsByMood, getSongDetails, searchSongs } from "../controllers/musicController.js";

const router = Router();

router.get("/youtube/moods/:mood/songs", getSongsByMood);
router.get("/youtube/songs", searchSongs);
router.get("/youtube/songs/:id", getSongDetails);

export default router;
