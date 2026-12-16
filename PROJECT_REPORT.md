# MOODORA

## Mood-Based Music and Wellbeing Web Application

**Project Report**

---

**Submitted by:** [Student Name]  
**Roll Number / Registration Number:** [Roll Number]  
**Course:** [Course Name]  
**Department:** [Department Name]  
**Institution:** [Institution Name]  
**Academic Year:** [Academic Year]  
**Submission Date:** December 12, 2026

---

## Table of Contents

1. [Certificate](#1-certificate)
2. [Acknowledgement](#2-acknowledgement)
3. [Abstract](#3-abstract)
4. [Introduction](#4-introduction)
5. [Problem Statement](#5-problem-statement)
6. [Project Objectives](#6-project-objectives)
7. [Scope](#7-project-scope)
8. [Requirement Analysis](#8-requirement-analysis)
9. [System Analysis and Design](#9-system-analysis-and-design)
10. [Technology Stack](#10-technology-stack)
11. [System Architecture](#11-system-architecture)
12. [Database Design](#12-database-design)
13. [Modules and Implementation](#13-modules-and-implementation)
14. [REST API](#14-rest-api)
15. [Security Implementation](#15-security-implementation)
16. [User Interface](#16-user-interface)
17. [Deployment](#17-deployment)
18. [Installation and Setup](#18-installation-and-setup)
19. [Testing](#19-testing)
20. [Results and Screenshots](#20-results-and-screenshots)
21. [Advantages](#21-advantages)
22. [Limitations](#22-limitations)
23. [Future Enhancements](#23-future-enhancements)
24. [Conclusion](#24-conclusion)
25. [References](#25-references)

---

## 1. Certificate

This is to certify that the project titled **“MOODORA: Mood-Based Music and Wellbeing Web Application”** is a bona fide work carried out by **[Student Name]** under the guidance of **[Guide Name]**.

The project work is submitted in partial fulfillment of the requirements for the course **[Course Name]** during the academic year **[Academic Year]**.

**Student Signature:** ____________________  
**Guide Signature:** ____________________  
**Head of Department:** ____________________  
**Date:** ____________________

---

## 2. Acknowledgement

I express my sincere gratitude to **[Institution Name]**, the Department of **[Department Name]**, and all faculty members who supported this project.

I thank **[Guide Name]** for guidance and valuable feedback throughout the development process. I also acknowledge the open-source communities behind React, Node.js, Express, MongoDB, Mongoose, Vite, and Docker.

---

## 3. Abstract

Moodora is a full-stack mood-based music and wellbeing web application that helps users select their current emotional state and receive matching recommendations. The application provides eight mood categories: happy, sad, angry, relaxed, romantic, stressed, bored, and motivated.

Registered users can sign in securely, save songs, quotes, and activities, view their recent mood history, and open a protected mood-based music experience. The frontend is built with React and Vite, while the backend uses Node.js, Express, and MongoDB through Mongoose.

Music discovery uses the YouTube Data API v3. The application searches for mood-related videos, verifies embedding availability, and displays selected tracks in a YouTube player. Music files are not stored or hosted by Moodora. Authentication uses bcrypt password hashing, short-lived JWT access cookies, rotating refresh sessions, protected routes, and HTTP security middleware.

---

## 4. Introduction

Modern users often seek quick, personalized ways to improve their current mood. Moodora combines emotional check-ins with media recommendations in a private, account-based web experience.

The system has three main parts:

1. A React frontend for authentication, mood selection, recommendations, favorites, profile management, and music playback.
2. An Express REST API for authentication, mood history, favorites, recommendations, and YouTube music search.
3. MongoDB collections for users, refresh sessions, mood events, recommendations, and favorites.

Moodora is also designed for containerized deployment. Docker Compose starts MongoDB, the backend API, and the frontend application together.

---

## 5. Problem Statement

Existing entertainment platforms can require users to search manually and do not always organize content around an explicit emotional state. Moodora addresses the need for a simple application that:

- Allows a user to identify their current mood.
- Presents mood-relevant quotes, activities, and music.
- Keeps recommendations and personal history separate for each account.
- Provides controlled access to user-specific features.
- Offers a responsive experience for desktop and mobile screens.
- Uses secure authentication and session management.

---

## 6. Project Objectives

The primary objectives are to:

- Develop an account-based mood wellbeing application.
- Support eight standardized mood categories.
- Provide mood-specific recommendations.
- Integrate YouTube Data API v3 for music discovery.
- Store favorites and mood check-ins for each authenticated user.
- Prevent unauthenticated access to protected pages and APIs.
- Use HTTP-only cookies and rotating refresh sessions.
- Provide local and Docker-based setup options.
- Deploy the frontend and backend on separate or shared hosting environments.
- Maintain an accessible, responsive, and visually engaging interface.

---

## 7. Project Scope

### 7.1 In Scope

- User registration and login.
- English and Hindi interface/content preference.
- Mood selection and mood check-in history.
- Mood-based recommendations.
- YouTube music search and embedded playback.
- English, Hindi, and sleep music modes.
- Account-specific song, quote, and activity favorites.
- Session refresh and logout.
- Profile and security information.
- Local and Docker deployment.

### 7.2 Out of Scope

- Hosting or downloading music files.
- Real-time voice or video communication.
- Native Android or iOS applications.
- Medical diagnosis or clinical treatment.
- Social networking or public sharing.
- Password-reset email delivery.
- Offline media playback.

---

## 8. Requirement Analysis

### 8.1 Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-01 | A visitor can register with a name, email, and password. |
| FR-02 | A registered user can log in and receive an authenticated session. |
| FR-03 | A user can view and select eight supported moods. |
| FR-04 | The system can display mood-based recommendations. |
| FR-05 | A logged-in user can record mood check-ins. |
| FR-06 | A logged-in user can view recent mood history. |
| FR-07 | The system can search YouTube videos for a selected mood or search term. |
| FR-08 | The system can restrict and filter music by English, Hindi, or sleep mode. |
| FR-09 | A logged-in user can save songs, quotes, and activities. |
| FR-10 | A logged-in user can remove saved favorites. |
| FR-11 | An authenticated user can refresh or logout from the current session. |
| FR-12 | Protected frontend routes must redirect unauthenticated visitors to the authentication page. |
| FR-13 | The backend must start only after database connection and recommendation seeding succeed. |

### 8.2 Non-Functional Requirements

| Category | Requirement |
| --- | --- |
| Security | Passwords must be hashed; authentication cookies must be HTTP-only; secrets must remain outside source code. |
| Privacy | Mood history, favorites, and sessions must be associated with the correct user. |
| Availability | Docker services must include health checks and restart policies. |
| Performance | API responses must be structured and UI loading/error states must be handled. |
| Usability | The interface must remain usable on small and large screens. |
| Accessibility | The interface must respect reduced-motion preferences and provide meaningful labels. |
| Scalability | MongoDB collections and REST endpoints should support account growth. |
| Reliability | Authentication refresh and database startup errors should be handled consistently. |

### 8.3 Hardware and Software Requirements

**Development hardware:**

- 4 GB RAM or more recommended.
- Internet connection for package installation and YouTube API requests.
- Node.js-compatible operating system.

**Software:**

- Node.js 20.19+ or 22.12+, or Node.js 20+ for backend scripts.
- npm.
- MongoDB or MongoDB Atlas.
- A YouTube Data API v3 key.
- Docker Desktop or Docker Engine with Compose for container deployment.
- A modern browser such as Chrome, Edge, or Firefox.

---

## 9. System Analysis and Design

### 9.1 Existing System

Typical music discovery platforms provide playlists or search features but do not consistently combine mood selection, private mood history, recommendations, and account-specific wellbeing resources in one workflow.

### 9.2 Proposed System

Moodora provides a unified flow:

1. A visitor creates an account or logs in.
2. The user selects a mood.
3. The dashboard displays recommendations for that mood.
4. The user records the check-in.
5. The user opens an immersive music experience.
6. The backend retrieves relevant embeddable YouTube tracks.
7. Favorites and history remain tied to the authenticated account.

### 9.3 User Roles

| Role | Permissions |
| --- | --- |
| Guest | Register, log in, access public recommendations and music search. |
| Authenticated user | Record moods, view history, save/remove favorites, refresh or logout, access protected experiences. |

### 9.4 Use Case Summary

```mermaid
flowchart LR
    Guest[Guest]
    User[Authenticated User]
    API[Express API]
    DB[(MongoDB)]
    YouTube[YouTube Data API]

    Guest -->|Register / Login| API
    User -->|Select mood / Save favorites| API
    User -->|Open protected experience| API
    API --> DB
    API -->|Search and validate videos| YouTube
```

---

## 10. Technology Stack

| Area | Technology | Use |
| --- | --- | --- |
| Frontend | React 18 | Component-based user interface |
| Routing | React Router | Application and protected routes |
| Build tool | Vite | Development server and production build |
| Styling | Tailwind CSS v4 | Utility styling and responsive UI |
| Icons | Lucide React | Interface icons |
| Backend | Node.js and Express 4 | REST API and middleware |
| Database | MongoDB | Persistent application data |
| ODM | Mongoose 8 | Schemas, validation, queries |
| Authentication | JWT and bcryptjs | Session access and password protection |
| Music | YouTube Data API v3 | Search and video metadata |
| Security | Helmet and CORS | HTTP headers and origin policy |
| Containerization | Docker and Docker Compose | Multi-service deployment |
| Web server | Nginx | Static frontend serving and API proxy |

---

## 11. System Architecture

### 11.1 Architecture Diagram

```mermaid
flowchart TB
    Browser[Web Browser]
    Frontend[React + Vite Frontend]
    Nginx[Nginx Reverse Proxy]
    Backend[Express REST API]
    Mongo[(MongoDB)]
    YouTube[YouTube Data API]

    Browser --> Frontend
    Browser -->|HTTP /api| Nginx
    Nginx -->|Proxy /api| Backend
    Frontend -->|Client API requests| Nginx
    Backend --> Mongo
    Backend --> YouTube
```

### 11.2 Request Flow

1. The browser requests a frontend route.
2. React Router renders public or protected views.
3. The API client sends credentialed requests to `/api`.
4. Express applies security middleware and routing.
5. Protected routes validate the access cookie.
6. Controllers perform data validation and database operations.
7. Music routes call YouTube through the server-side API key.
8. JSON responses are consumed by React contexts and components.

---

## 12. Database Design

### 12.1 Collections

#### User

Stores account details and language preference.

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectId | Unique user identifier |
| `name` | String | Display name |
| `email` | String | Unique normalized email |
| `password` | String | bcrypt password hash |
| `language` | String | `en` or `hi` |
| `createdAt` | Date | Account creation time |

#### MoodHistory

Stores individual mood check-ins.

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectId | Unique check-in identifier |
| `userId` | ObjectId | User reference |
| `mood` | String | One of eight supported moods |
| `createdAt` | Date | Check-in time |

Records are indexed by user and creation time.

#### Favourite

Stores a display snapshot for saved songs, quotes, and activities.

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectId | Unique favorite identifier |
| `userId` | ObjectId | User reference |
| `itemType` | String | `song`, `quote`, or `activity` |
| `itemId` | String | Unique item identifier |
| `title` | String | Display title |
| `metadata` | Mixed | Additional item data |

A compound unique index prevents duplicate favorites for the same user, type, and item.

#### RefreshToken

Stores hashed refresh-token records rather than raw token values.

| Field | Type | Description |
| --- | --- | --- |
| `_id` | ObjectId | Unique session record |
| `userId` | ObjectId | User reference |
| `tokenHash` | String | SHA-256 hash of refresh token |
| `expiresAt` | Date | Session expiration |
| `revokedAt` | Date | Optional logout/revocation time |
| `familyId` | String | Rotating session family |

#### Recommendation

Stores mood-specific recommendation sets.

| Field | Type | Description |
| --- | --- | --- |
| `mood` | String | Supported mood identifier |
| `label` | String | Display name |
| `songs` | Array | Music suggestions |
| `quotes` | Array | Wellbeing quotes |
| `activities` | Array | Suggested activities |

The recommendation utility seeds or updates all eight mood sets during backend startup.

---

## 13. Modules and Implementation

### 13.1 Authentication Module

The authentication module supports registration, login, current-user retrieval, refresh, and logout.

- Password candidates are verified using bcryptjs.
- Passwords are hashed with 12 salt rounds.
- Access JWTs expire after 15 minutes.
- Refresh tokens are opaque random values hashed with SHA-256.
- Default refresh sessions expire after seven days.
- The “Remember me” option extends refresh sessions to 30 days.
- Login and registration are limited to 20 requests per IP per 15 minutes.
- Refresh requests are limited to 30 requests per IP per 15 minutes.

### 13.2 Mood Module

The mood module validates that submitted moods are from the supported set and records events for the authenticated user. It returns the latest 50 mood history records in descending creation-time order.

### 13.3 Recommendation Module

The dashboard loads public recommendations. Recommendations can be filtered using a `mood` query parameter. Application startup seeds or updates eight recommendation sets.

### 13.4 Music Module

The backend:

- Builds mood-specific YouTube search queries.
- Supports English, Hindi, and sleep modes.
- Uses YouTube Data API v3.
- Fetches video details.
- Filters embed-ineligible or unavailable content.
- Uses title and channel metadata to assist with language filtering.
- Supplies embeddable video information to the frontend.

### 13.5 Favorites Module

The favorites module:

- Requires authentication.
- Stores only one copy of a user/item combination.
- Supports songs, quotes, and activities.
- Lists account-specific favorites.
- Deletes only the favorite belonging to the current user.

### 13.6 Frontend Contexts

**AuthContext**

Maintains the current user, loading state, login, registration, logout, and session refresh behavior.

**MoodContext**

Provides selected mood and application mood-related state to dashboard and experience components.

The frontend API service retries protected requests once after a 401 response and deduplicates concurrent refresh operations.

### 13.7 Protected Routes

The frontend wraps `/dashboard` and `/experience/` with a protected route component. The React application redirects unauthenticated users to the login page.

---

## 14. REST API

All routes are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | API health check |
| `POST` | `/auth/register` | Public | Create a user account |
| `POST` | `/auth/login` | Public | Start an authenticated session |
| `POST` | `/auth/refresh` | Refresh cookie | Rotate refresh token |
| `POST` | `/auth/logout` | Session | Revoke session and clear cookies |
| `GET` | `/auth/me` | Authenticated | Get current account |
| `GET` | `/recommendations` | Public | List recommendations |
| `POST` | `/moods` | Authenticated | Record mood check-in |
| `GET` | `/moods/history` | Authenticated | Get latest mood history |
| `POST` | `/favorites` | Authenticated | Save a favorite |
| `GET` | `/favorites` | Authenticated | List favorites |
| `DELETE` | `/favorites/:id` | Authenticated | Delete a favorite |
| `GET` | `/music/youtube/moods/:mood/songs` | Public | Get mood music |
| `GET` | `/music/youtube/songs` | Public | Search YouTube music |
| `GET` | `/music/youtube/songs/:id` | Public | Get embeddable video details |

Example requests:

```text
GET /api/recommendations?mood=relaxed
GET /api/music/youtube/moods/happy/songs?language=hi&mode=hi
GET /api/music/youtube/moods/relaxed/songs?mode=sleep
GET /api/music/youtube/songs?search=calm%20acoustic&language=en&mode=en
```

---

## 15. Security Implementation

### 15.1 Password Security

Plain-text passwords are not stored. `bcryptjs` creates a salted hash using 12 rounds. Login verifies the candidate password using the stored hash.

### 15.2 Session Security

- Access tokens are short-lived JWTs stored in HTTP-only cookies.
- Refresh tokens are random opaque values.
- Only SHA-256 hashes of refresh tokens are persisted.
- Refresh tokens rotate and may be revoked.
- Logout clears cookies and revokes the active refresh session.
- Secure cookies are enabled for production environments.

### 15.3 HTTP Security

The backend uses:

- Helmet security headers.
- A configured CORS origin allowlist.
- Credentials-enabled CORS requests.
- JSON request size limits.
- Authentication middleware for protected endpoints.
- Centralized 404 and error handlers.
- Endpoint-specific rate limiting.
- `x-powered-by` removal.

### 15.4 Secret Management

Real secrets are not placed in source code or frontend variables. `.env` files should remain private. `JWT_SECRET` must contain at least 32 characters and must not use the example placeholder.

---

## 16. User Interface

The interface is organized around the following pages and components:

- Authentication page for registration and login.
- Dashboard for mood selection, recommendations, favorites, history, and profile.
- Mood experience page for full-screen visual and music playback.
- Navigation bar and footer.
- Mood and emoji artwork.
- Loading, error, and empty states.
- Quote carousel.
- Music controls and volume controls.
- Security panel for session information and logout.

The frontend respects the user's reduced-motion preference and adapts layouts to smaller screens.

---

## 17. Deployment

### 17.1 Docker Deployment

Docker Compose defines:

- `mongo`: MongoDB 7.0 with persistent `mongo-data` volume.
- `backend`: Express API built from `backend/Dockerfile`.
- `frontend`: Vite build served by Nginx on the host port configured by `FRONTEND_PORT`, default `8081`.

The backend waits for MongoDB to become healthy. Docker health checks monitor MongoDB and the API.

### 17.2 Vercel and Render Deployment

The frontend can be deployed to Vercel with `frontend` as the root directory. The backend can be deployed to Render as a Node or Docker service.

Required backend production settings include:

- `NODE_ENV=production`
- `FRONTEND_URL` set to the exact frontend origin
- `MONGODB_USE_LOCAL=false`
- `MONGODB_URI`
- `JWT_SECRET`
- `YOUTUBE_API_KEY`

The frontend build-time variable `VITE_API_URL` identifies the backend API URL.

HTTPS is required for production authentication cookies.

---

## 18. Installation and Setup

### 18.1 Local Setup

1. Clone the repository:

```powershell
git clone https://github.com/rishi83-lgtm/MOODORA.git
cd MOODORA
```

2. Create environment files:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

3. Configure `backend\.env` with a valid MongoDB URI, a random JWT secret of at least 32 characters, and a YouTube Data API key.

4. Install and start the backend:

```powershell
cd backend
npm install
npm run dev
```

5. In a second terminal, install and start the frontend:

```powershell
cd frontend
npm install
npm run dev
```

6. Open `http://localhost:5173`.

### 18.2 Docker Setup

```powershell
Copy-Item backend\.env.example backend\.env
docker compose up --build
```

Open `http://localhost:8081`.

Stop containers:

```powershell
docker compose down
```

Remove database data:

```powershell
docker compose down --volumes
```

---

## 19. Testing

### 19.1 Build Verification

The frontend production build can be verified from the frontend directory:

```powershell
npm run build
```

A successful build produces the `dist` directory.

### 19.2 API Health Verification

After starting the backend or Docker Compose:

```text
GET http://localhost:5000/api/health
```

Expected response:

```json
{"status":"ok"}
```

For Docker, the frontend is exposed on port `8081` and the backend health check uses port `5000` internally.

### 19.3 Manual Test Cases

| Test ID | Scenario | Expected Result |
| --- | --- | --- |
| TC-01 | Register with valid details | Account is created and the user is authenticated |
| TC-02 | Register with an existing email | Registration is rejected |
| TC-03 | Log in with incorrect password | Login fails with an appropriate error |
| TC-04 | Open `/dashboard` while logged out | User is redirected to login |
| TC-05 | Select each supported mood | Mood recommendations and state update |
| TC-06 | Save a song | Favorite appears and duplicate is prevented |
| TC-07 | Remove a favorite | Favorite is deleted for the current user |
| TC-08 | View mood history | Recent check-ins appear in descending time order |
| TC-09 | Search for English music | Eligible English or region-appropriate results are returned |
| TC-10 | Search in sleep mode | Relaxing/sleep-oriented results are displayed |
| TC-11 | Use an invalid YouTube key | Configuration error is returned safely |
| TC-12 | Refresh an expired access cookie | Session is refreshed once or the user is redirected |
| TC-13 | Logout | Session is revoked and cookies are cleared |
| TC-14 | Open the frontend on a small screen | Layout remains usable and responsive |

No dedicated automated test suite is currently included in the package scripts. Future work should add unit and integration tests using a JavaScript test framework.

---

## 20. Results and Screenshots

Insert the following project screenshots before final submission:

1. Registration and login interface.
2. Dashboard with mood selection.
3. Mood recommendations.
4. Mood history.
5. Music experience.
6. Favorites view.
7. Profile/security panel.
8. Mobile responsive view.
9. Docker containers running successfully.
10. `/api/health` response.

Suggested screenshot captions:

- **Figure 1:** Moodora authentication screen.
- **Figure 2:** Mood selection dashboard.
- **Figure 3:** Music experience interface.
- **Figure 4:** Docker Compose services.

---

## 21. Advantages

- Centralizes mood selection, recommendations, and music discovery.
- Keeps personal data private to each account.
- Uses secure password and session mechanisms.
- Separates frontend, backend, database, and external music API.
- Supports local and container-based setup.
- Uses server-side API secrets.
- Provides a responsive interface.
- Allows future scaling through REST endpoints and MongoDB.

---

## 22. Limitations

- Music availability depends on YouTube embedding settings and regional restrictions.
- The YouTube Data API is subject to quotas and can return configuration or search errors.
- Mood recommendations are not clinical assessments.
- Password-reset email delivery is not implemented.
- The project does not host or download music files.
- The frontend and backend have package scripts but no complete automated test suite.
- Music language filtering relies partly on metadata and title/channel markers.
- MongoDB and external API availability affect runtime behavior.

---

## 23. Future Enhancements

- Add automated unit, API, and end-to-end tests.
- Implement password reset and email verification.
- Add OAuth login providers.
- Introduce user-controlled recommendation preferences.
- Add advanced mood analytics and charts.
- Support playlists and persistent playback queues.
- Add progressive web app/offline capability.
- Integrate additional lawful music providers.
- Add multilingual UI beyond English and Hindi.
- Add administrator management tools.
- Improve accessibility audits and automated UI checks.
- Add logging, monitoring, and alerting.
- Introduce Redis-based caching or rate-limit storage.
- Add data export and account deletion controls.

---

## 24. Conclusion

Moodora demonstrates a complete MERN-style mood and wellbeing web application. It combines user authentication, protected routes, mood tracking, favorites, YouTube music search, responsive UI components, MongoDB persistence, and Docker deployment.

The project separates user-facing concerns from backend security and external API integration. Although it is not a clinical wellbeing system, it provides a practical and extensible foundation for personal mood recommendations and music experiences.

---

## 25. References

1. React Documentation: https://react.dev/
2. React Router Documentation: https://reactrouter.com/
3. Vite Documentation: https://vite.dev/
4. Tailwind CSS Documentation: https://tailwindcss.com/
5. Node.js Documentation: https://nodejs.org/
6. Express Documentation: https://expressjs.com/
7. MongoDB Documentation: https://www.mongodb.com/docs/
8. Mongoose Documentation: https://mongoosejs.com/docs/
9. YouTube Data API Documentation: https://developers.google.com/youtube/v3
10. Helmet Documentation: https://helmetjs.github.io/
11. Docker Documentation: https://docs.docker.com/
12. Docker Compose Documentation: https://docs.docker.com/compose/
13. OWASP Authentication and Session Management guidance: https://owasp.org/
