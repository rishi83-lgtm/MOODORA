import { Router } from "express";
import rateLimit from "express-rate-limit";
import { login, logout, me, refreshSession, register } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
// Credential and refresh limits live at the authentication route boundary.
const credentialLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many sign-in attempts. Please wait a few minutes and try again." },
});
const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many session refresh requests. Please wait and try again." },
});

router.post("/register", credentialLimiter, register);
router.post("/login", credentialLimiter, login);
router.post("/refresh", refreshLimiter, refreshSession);
router.post("/logout", logout);
router.get("/me", requireAuth, me);

export default router;
