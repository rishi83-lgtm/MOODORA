import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import mongoose from "mongoose";
import { connectDatabase } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import favouriteRoutes from "./routes/favouriteRoutes.js";
import musicRoutes from "./routes/musicRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import { seedRecommendations } from "./utils/seedRecommendations.js";

const app = express();
const port = Number(process.env.PORT || 5000);
app.set("trust proxy", 1);
const jwtSecret = process.env.JWT_SECRET;
const normalizedJwtSecret = jwtSecret?.trim();
const configuredFrontendOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) => {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("FRONTEND_URL entries must use HTTP or HTTPS.");
    }
    return url.origin;
  });
const frontendOrigins = [
  ...configuredFrontendOrigins,
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
];

async function existingMoodoraBackendIsHealthy() {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/health`, {
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return false;
    const body = await response.json();
    return body.status === "ok";
  } catch {
    return false;
  }
}

if (!normalizedJwtSecret || normalizedJwtSecret.length < 32) {
  const reason = normalizedJwtSecret
    ? "must contain at least 32 non-whitespace characters"
    : "is missing or empty";
  throw new Error(`JWT_SECRET ${reason}. Set it in this Render service's Environment and redeploy.`);
}
if (normalizedJwtSecret === "replace-this-with-a-long-random-secret") {
  throw new Error("JWT_SECRET must not use the example placeholder. Set a random value in Render and redeploy.");
}

app.disable("x-powered-by");
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginOpenerPolicy: false,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "https://www.youtube.com", "https://s.ytimg.com"],
        frameSrc: ["'self'", "https://www.youtube.com", "https://www.youtube-nocookie.com"],
        mediaSrc: ["'self'", "data:", "blob:", "https://*.googlevideo.com"],
        connectSrc: [
          "'self'",
          "https://www.youtube.com",
          "https://*.youtube.com",
          "https://*.ytimg.com",
          "https://www.googleapis.com",
          "https://www.google.com",
          "https://*.gstatic.com",
          "https://*.googlevideo.com",
        ],
        imgSrc: ["'self'", "data:", "https:", "blob:"],
      },
    },
  }),
);
app.use(
  cors({
    origin: frontendOrigins,
    credentials: true,
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/moods", moodRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/favorites", favouriteRoutes);
app.use("/api/music", musicRoutes);
app.use(notFound);
app.use(errorHandler);

// Requirement 13: the API starts only after the configured database is connected and recommendations are available.
connectDatabase()
  .then(seedRecommendations)
  .then(() => {
    const server = app.listen(port, "0.0.0.0", () => {
      console.info(`Moodora API listening on 0.0.0.0:${port}`);
    });

    server.on("error", async (error) => {
      if (error.code === "EADDRINUSE") {
        if (await existingMoodoraBackendIsHealthy()) {
          console.info(
            `Moodora backend is already running and healthy on http://localhost:${port}.`,
          );
          await mongoose.disconnect();
          process.exitCode = 0;
          return;
        }
        console.error(`Port ${port} is occupied by a process that is not Moodora.`);
      } else {
        console.error("Moodora server could not listen:", error.message);
      }
      mongoose.disconnect().finally(() => {
        process.exitCode = 1;
      });
    });
  })
  .catch((error) => {
    console.error("Moodora could not start:", error.message);
    process.exitCode = 1;
  });