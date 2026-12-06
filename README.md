# Moodora

**Feel Your Mood. Find Your Vibe.**

Moodora is a MERN application with authentication, a protected dashboard, and a dedicated protected mood-based music experience. The dashboard keeps Home, My Favorites, Mood History and Profile inside sections/drawers rather than adding routes. The login/signup copy follows the supplied `Moodora.md`; its purple/navy glassmorphism styling is adapted from `Moodora.html` and `moodora-web-app.zip`.

## Features

- Register/login with server-side validation, bcrypt password hashes, 15-minute JWT access cookies and rotating HTTP-only refresh cookies. “Remember me” sets a 30-day refresh session; unchecked login uses a browser-session cookie with a seven-day server-side expiry.
- Refresh tokens are opaque, rotated on use, and stored only as SHA-256 hashes. Sign-in, registration and refresh endpoints have per-IP rate limits.
- Eight mood choices; recommendations are read from MongoDB and mood check-ins are saved per user.
- Mood-specific English, Hindi and sleep music uses YouTube Data API search and the visible YouTube embedded player.
- The supplied `moodora-animations.zip` CSS/JS is integrated with React lifecycle cleanup: aurora and floating music notes, orbital emojis, section reveals, staggered mood cards, mood-color glows, recommendation pop-ins, favorite heart/burst effects and a scroll-progress bar. Reduced-motion preferences are respected.
- Mood-specific quotes can be rotated and copied; songs, quotes and activities can be saved/removed as favorites.
- Favorites and recent mood history are stored per authenticated account.
- Selecting a mood opens a protected, dedicated `/experience/?mood=<mood>` music screen with mood lighting, random tracks, a visualizer fallback, randomly rotated quotes every 15 seconds, and saved favorites. The experience does not keep or show a recently played song history.
- Choose English or Hindi at login/signup; the preference is saved to the user profile and selects matching mood quotes and localized music previews.
- Responsive layouts, loading/error states, React Context/hooks, React Router protected dashboard and Tailwind CSS v4.

## Requirements

- Node.js 20.19+ or 22.12+ and npm.
- MongoDB installed locally for development, or a MongoDB Atlas cluster and database user.

## Configure environment

From the project root in PowerShell:

```powershell
Copy-Item backend\.env.example backend\.env -Force
Copy-Item frontend\.env.example frontend\.env -Force
```

For local development, `backend\.env.example` selects local MongoDB by default:

```env
MONGODB_USE_LOCAL=true
MONGODB_LOCAL_URI=mongodb://127.0.0.1:27017/moodora
YOUTUBE_API_KEY=<your-youtube-data-api-v3-key>
```

Keep your Atlas URI in `MONGODB_URI`. To use Atlas instead, set `MONGODB_USE_LOCAL=false` and allow your development IP address in Atlas Network Access. Edit `backend\.env`:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://<username>:<url-encoded-password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=<a-random-secret-at-least-32-characters-long>
ACCESS_COOKIE_NAME=moodora_access
REFRESH_COOKIE_NAME=moodora_refresh
YOUTUBE_API_KEY=<your-youtube-data-api-v3-key>
```

Generate a secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. URL-encode special characters in the Atlas password. Never put Atlas credentials or the JWT secret in frontend variables or commit `.env` files.

`frontend\.env` defaults to `VITE_API_URL=/api`; Vite proxies `/api` to the local backend. Set `YOUTUBE_API_KEY` in `backend\.env` to a key with YouTube Data API v3 enabled. The experience embeds YouTube's visible player, including its controls and branding. `VITE_QUOTES_API_URL` configures the optional quotes provider; leave it blank to use original Moodora sample quotes. For production, use HTTPS and serve the frontend/API on the same site (or through a same-origin reverse proxy) so the secure HTTP-only cookie works as intended.

## Install and run

Open two PowerShell terminals from the project root.

Terminal 1 — backend:

```powershell
cd backend
npm install
npm run dev
```

Terminal 2 — frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`). On first backend startup, Moodora connects to the MongoDB instance selected in the backend environment and upserts the eight recommendation sets. The API intentionally does not start when MongoDB or `JWT_SECRET` is unavailable.

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create account and issue session cookie |
| POST | `/api/auth/login` | Sign in and issue session cookie |
| POST | `/api/auth/refresh` | Rotate refresh token and issue a new access cookie |
| POST | `/api/auth/logout` | Revoke the current refresh session and clear cookies |
| GET | `/api/auth/me` | Return current account |
| POST | `/api/moods` | Save an authenticated mood check-in |
| GET | `/api/moods/history` | Read the current user's recent history |
| GET | `/api/recommendations/?mood=happy` | Read all recommendations or one mood |
| POST | `/api/favorites` | Save a song, quote or activity |
| GET | `/api/favorites` | List the current user's favorites |
| DELETE | `/api/favorites/:id` | Remove one of the current user's favorites |
| GET | `/api/health` | API health check |

## Security code map

- JWT creation and access-cookie settings: `backend/utils/generateToken.js` and `backend/utils/sessionCookies.js`.
- Refresh-token hashing, rotation and revocation: `backend/utils/refreshTokens.js`, `backend/models/RefreshToken.js`, and `backend/controllers/authController.js`.
- Login/register/refresh rate limits and route wiring: `backend/routes/authRoutes.js`.
- Access-cookie verification: `backend/middleware/authMiddleware.js`.
- Bcrypt password hashing/verification (12 salt rounds): `backend/utils/passwordHash.js`, called by `backend/controllers/authController.js` and `backend/models/User.js`.
- Automatic refresh/retry and session state: `frontend/src/services/api.js` and `frontend/src/context/AuthContext.jsx`.
- Separate session-security UI: `frontend/src/components/SecurityPanel.jsx`, used by `frontend/src/components/ProfileDrawer.jsx`.

## Structure

```text
frontend/
  src/
    components/   Reusable navigation, cards, loader, profile drawer and errors
    context/      Authentication and mood/recommendation state
    hooks/        Context hooks
    pages/        Auth.jsx, Dashboard.jsx and MoodExperience.jsx
    routes/       Protected dashboard route
    services/     Fetch API client, API configuration, music and quote services
    utils/        Form validation
    animations.css/.js  Supplied animation styles and React-safe animation helpers
  index.html
  vite.config.js
backend/
  config/         MongoDB connection
  controllers/    Authentication, mood, recommendation and favorite handlers
  middleware/     Authentication and API error handling
  models/         User, MoodHistory, Favourite and Recommendation schemas
  routes/         REST route definitions
  utils/          JWT, curated recommendation data and database seeding
  server.js
```

The source includes short comments at implementation points corresponding to the assignment rubric (components/responsiveness/Tailwind, Fetch and errors, props/state/conditional rendering, routes/forms/hooks, REST APIs and environment/MongoDB/Mongoose).

## Notes

- Password-reset email delivery is not configured; the UI explains this rather than claiming an email was sent.
- Dashboard music links open tracks on YouTube. The experience uses the YouTube embedded player, so video and YouTube branding remain visible.
- The supplied visual references contain no audio or artwork assets. Mood tiles use the reference's emoji/gradient artwork.
