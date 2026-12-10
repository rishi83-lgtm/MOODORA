# Moodora

**Feel Your Mood. Find Your Vibe.**

Moodora is a mood-based music and wellbeing web app. Users can choose how they feel, explore matching recommendations, and enter a focused music experience with mood-aware English, Hindi, or sleep music. Accounts keep favorites and mood check-ins private to each user.

The project is a JavaScript MERN application: React and Vite on the frontend, Express and Node.js on the backend, and MongoDB with Mongoose for persistence.

## What you can do

- Create an account, sign in, and choose English or Hindi as the interface/content preference.
- Choose from eight moods: happy, sad, angry, relaxed, romantic, stressed, bored, and motivated.
- Browse recommendations for a selected mood and record mood check-ins.
- Open a protected music experience with matching English, Hindi, or sleep-mode YouTube results. The embedded YouTube player is used for playback; tracks are not hosted by Moodora.
- Search for a YouTube track and load its details.
- Save songs, quotes, and activities to account-specific favorites. Song and quote favorites are limited to three each.
- Review recent mood history and manage the current session from the profile/security panel.
- Use a responsive interface with mood artwork, animation, loading, and error states. Reduced-motion preferences are respected.

YouTube search results and playback availability depend on the YouTube Data API, regional availability, and each video's embedding settings. The project does not provide or store music files.

## How it works

1. Register or sign in. The backend verifies credentials and creates an HTTP-only cookie session.
2. Select a mood on the dashboard. Mood recommendations come from the MongoDB recommendation collection; signed-in mood check-ins are saved to the user's history.
3. Choose English, Hindi, or sleep music. The backend searches YouTube for mood-matched videos, checks that they can be embedded, and filters English/Hindi results using available language metadata and title/channel markers.
4. Play a selected track in the embedded player, browse another track, or save favorites.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 18, React Router, Vite, Tailwind CSS v4, Lucide icons |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB (local development or MongoDB Atlas) |
| Authentication | bcryptjs, JWT access cookies, rotating refresh sessions |
| Music search | YouTube Data API v3 and YouTube embedded player |
| HTTP security | Helmet, CORS allowlist, HTTP-only cookies, endpoint rate limits |

## Project layout

```text
MOODORA/
  backend/
    config/         MongoDB connection
    controllers/    Authentication, mood, music, recommendations, favorites
    middleware/     Authentication and centralized error handling
    models/         User, refresh token, mood history, favorite, recommendation
    routes/         Express REST API routes
    utils/          Password hashing, tokens, cookies, recommendation seeding
    server.js       Express setup and startup
  frontend/
    src/
      components/   Reusable UI, profile/security panel, music experience
      context/      Authentication and mood state
      hooks/        Context hooks
      pages/        Login/signup, dashboard, mood experience
      routes/       Protected route wrapper
      services/     API client, music, quotes, configuration
      utils/        Form validation
    index.html
    vite.config.js
  .gitignore
  README.md
```

### Main application routes

- `/` and `/login` — login and registration.
- `/dashboard` — protected mood dashboard, recommendations, favorites, history, and profile.
- `/experience/` — protected mood-based music experience.

The frontend retries a protected API request once after refreshing an expired access session. Concurrent refresh requests are deduplicated.

## Requirements

- Node.js 20.19+ or 22.12+ and npm.
- MongoDB locally, or a MongoDB Atlas cluster and database user.
- A YouTube Data API v3 key for music search.

## Run locally

Clone the repository and enter the project directory:

```powershell
git clone https://github.com/rishi83-lgtm/MOODORA.git
cd MOODORA
```

Create local environment files from the examples:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Edit `backend\.env` before starting the server:

1. Set `JWT_SECRET` to a unique random value of at least 32 characters. For example:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

2. Set `YOUTUBE_API_KEY` to a key with YouTube Data API v3 enabled.
3. Choose the database configuration described below.

Start the backend in one terminal:

```powershell
cd backend
npm install
npm run dev
```

Start the frontend in a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`). The Vite development server proxies `/api` requests to the backend at `http://localhost:5000`. The backend connects to MongoDB and seeds/updates the eight mood recommendation sets before it starts accepting requests.

To create a production frontend bundle, run `npm run build` from the `frontend` directory. The backend can be started with `npm start` from `backend`.

## Run with Docker

Install Docker Desktop (or Docker Engine with the Compose plugin), then create the backend environment file:

```powershell
Copy-Item backend\.env.example backend\.env
```

Edit `backend\.env` and set `JWT_SECRET` to a random value of at least 32 characters and `YOUTUBE_API_KEY` to your YouTube Data API v3 key. The Compose setup uses the MongoDB container by default; the `MONGODB_LOCAL_URI` in `backend\.env` is overridden with the container network address.

Build and start the app from the repository root:

```powershell
docker compose up --build
```

Open `http://localhost:8081`. The frontend container serves the production Vite build and proxies `/api` requests to the backend. MongoDB data is stored in the `mongo-data` Docker volume and survives container restarts. Stop the containers with `docker compose down`; to also permanently remove the database volume, run `docker compose down --volumes`.

For an Atlas-backed deployment, set `MONGODB_URI` in `backend\.env`, and set `MONGODB_USE_LOCAL=false`, `NODE_ENV=production`, and `FRONTEND_URL` to the public frontend origin in the root `.env` file. Use HTTPS in production because authentication cookies are marked secure when `NODE_ENV=production`. Do not commit either `.env` file.

## Environment configuration

### Backend

`backend\.env.example` contains placeholders, not production credentials. Replace them in your private `backend\.env`:

| Variable | Purpose |
| --- | --- |
| `PORT` | Backend port; defaults to `5000`. |
| `NODE_ENV` | Runtime environment. |
| `FRONTEND_URL` | Allowed frontend origin; normally `http://localhost:5173` in development. |
| `JWT_SECRET` | Random secret of at least 32 characters used to sign access JWTs. |
| `ACCESS_COOKIE_NAME` | Name of the short-lived access cookie. |
| `REFRESH_COOKIE_NAME` | Name of the refresh cookie. |
| `MONGODB_USE_LOCAL` | Set to `true` to use local MongoDB in development; otherwise Atlas is selected. |
| `MONGODB_LOCAL_URI` | Local MongoDB connection string, normally `mongodb://127.0.0.1:27017/moodora`. |
| `MONGODB_URI` | MongoDB Atlas connection string used when local mode is off. |
| `YOUTUBE_API_KEY` | Server-side YouTube Data API v3 key. |

For Atlas, set `MONGODB_USE_LOCAL=false`, configure `MONGODB_URI`, and allow the development/deployment host in Atlas Network Access. URL-encode special characters in the database password. Local MongoDB mode is rejected in production.

### Frontend

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend URL or API base URL. Defaults to `/api`; a Render service root URL is normalized to include `/api`. |
| `VITE_QUOTES_API_URL` | Optional quotes service URL; leave blank to use Moodora sample quotes. |

Do not put MongoDB credentials, `JWT_SECRET`, or `YOUTUBE_API_KEY` in frontend variables. Vite variables are included in browser-visible code.

### Deploy with Vercel and Render

- In Vercel, set the project Root Directory to `frontend`. Use the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory.
- In Vercel, set `VITE_API_URL` to the Render service URL (for example, `https://your-service.onrender.com` or `https://your-service.onrender.com/api`). Vite reads this at build time, so redeploy the frontend after changing it.
- In Render, set `FRONTEND_URL` to the exact Vercel site origin, such as `https://your-app.vercel.app` (no path). Separate explicitly allowed production or preview origins with commas. Do not use a wildcard origin when cookie credentials are enabled.
- In Render, set `NODE_ENV=production` for a Node-runtime service; the backend Docker image sets it automatically. Also set `MONGODB_USE_LOCAL=false`, `MONGODB_URI`, `JWT_SECRET` (random, at least 32 characters), and `YOUTUBE_API_KEY`. Keep database credentials and secrets only in Render's environment settings.
- Check backend availability at `https://your-service.onrender.com/api/health`. A `GET /` response saying `Route not found` is expected because the API is mounted under `/api`.

## REST API

All routes are prefixed with `/api`. Protected routes require the authentication cookie; the browser client sends credentials automatically.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Basic API health response. |
| `POST` | `/auth/register` | Public | Validate and create an account. |
| `POST` | `/auth/login` | Public | Verify credentials and start a session. |
| `POST` | `/auth/refresh` | Refresh cookie | Rotate the refresh token and issue a new access token. |
| `POST` | `/auth/logout` | Session | Revoke the current refresh session and clear cookies. |
| `GET` | `/auth/me` | Authenticated | Return the signed-in account. |
| `GET` | `/recommendations` | Public | Return all recommendations; optional `?mood=happy` filters by mood. |
| `POST` | `/moods` | Authenticated | Save a mood check-in. Body: `{"mood":"happy"}`. |
| `GET` | `/moods/history` | Authenticated | Return the user's latest 50 mood check-ins. |
| `POST` | `/favorites` | Authenticated | Save a song, quote, or activity. |
| `GET` | `/favorites` | Authenticated | List the signed-in user's favorites. |
| `DELETE` | `/favorites/:id` | Authenticated | Remove one of the signed-in user's favorites. |
| `GET` | `/music/youtube/moods/:mood/songs` | Public | Find music for a mood; accepts `language=en\|hi` and `mode=en\|hi\|sleep`. |
| `GET` | `/music/youtube/songs` | Public | Search music with `?search=<term>` and optional `language` / `mode`. |
| `GET` | `/music/youtube/songs/:id` | Public | Fetch details for an embeddable YouTube video. |

Example requests:

```text
GET /api/recommendations?mood=relaxed
GET /api/music/youtube/moods/happy/songs?language=hi&mode=hi
GET /api/music/youtube/moods/relaxed/songs?mode=sleep
GET /api/music/youtube/songs?search=calm%20acoustic&language=en&mode=en
```

The supported moods are `happy`, `sad`, `angry`, `relaxed`, `romantic`, `stressed`, `bored`, and `motivated`. Music endpoints require `YOUTUBE_API_KEY`; without it, music search returns a configuration error.

## Data and security

- **Passwords:** hashed with bcryptjs using 12 salt rounds. Plain-text passwords are not stored.
- **Access sessions:** short-lived JWT access tokens are delivered in HTTP-only cookies (15-minute lifetime).
- **Refresh sessions:** opaque refresh tokens are rotated, stored in MongoDB only as SHA-256 hashes, and revoked on logout. Session expiry is seven days by default and 30 days when “Remember me” is selected.
- **Rate limits:** login/registration share a limit of 20 requests per IP per 15 minutes; refresh is limited to 30 requests per IP per 15 minutes.
- **User data:** mood history, favorites, and refresh sessions are associated with the authenticated MongoDB user.
- **HTTP protections:** Helmet security headers, configured CORS origins, cookie-based authentication, and centralized API error handling.
- **Secrets:** `.env` files are ignored by Git. Keep real keys and database credentials out of commits and issue reports.

### Security code map

- Password hashing and verification: [`backend/utils/passwordHash.js`](backend/utils/passwordHash.js)
- Login, registration, refresh, and logout: [`backend/controllers/authController.js`](backend/controllers/authController.js)
- Refresh-token records and expiry: [`backend/models/RefreshToken.js`](backend/models/RefreshToken.js)
- Cookie settings and access-token creation: [`backend/utils/sessionCookies.js`](backend/utils/sessionCookies.js) and [`backend/utils/generateToken.js`](backend/utils/generateToken.js)
- Authentication and rate-limit routes: [`backend/routes/authRoutes.js`](backend/routes/authRoutes.js) and [`backend/middleware/authMiddleware.js`](backend/middleware/authMiddleware.js)
- Frontend refresh/retry behavior: [`frontend/src/services/api.js`](frontend/src/services/api.js)
- Security/session panel: [`frontend/src/components/SecurityPanel.jsx`](frontend/src/components/SecurityPanel.jsx)

## Troubleshooting

- **Backend exits during startup:** check that `backend\.env` exists, `JWT_SECRET` is at least 32 characters, and the selected MongoDB URI is valid and reachable.
- **Atlas connection fails:** verify the cluster username/password, URL-encode special password characters, and allow the current host IP in Atlas Network Access.
- **Music search fails:** check `YOUTUBE_API_KEY`, ensure YouTube Data API v3 is enabled for the key, and check its quota.
- **Frontend cannot reach the API:** run both development servers and confirm the Vite proxy target in `frontend\vite.config.js`.
- **A video will not play:** some YouTube videos disallow embedding or may be unavailable in the user's region.

Password-reset email delivery is not configured. For production, use HTTPS, set the correct frontend origin, and serve frontend and API on the same site (or through a same-origin reverse proxy) so secure HTTP-only cookies work as intended.
