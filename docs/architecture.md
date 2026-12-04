# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: React pages call the API only through the shared API client in `frontend/src`. Each route shows loading, data, a meaningful empty state ("No activities/teams/rankings/workout suggestions"), and a `role="alert"` message when the API fails.
- Logic tier decision: Express routes stay thin and validate input. Business rules (points, ranking, suggestions) live in services. Invalid input returns a deliberate 4xx, never a 500 from a cast error.
- Data tier decision: Mongoose models for users, teams, and activities, plus representative seed data in `src/scripts/seed.ts`. No business logic in the models.
- Activity tracking approach: POST validates `userId` and `teamId` as well-formed IDs that point to existing records. It computes `points` from `type` and `minutes`, sets `occurredAt`, and stores `user`, `team`, `type`, and `minutes`.
- Team management approach: POST requires `name` (400 if missing) and keeps `name` and `mascot`. GET lists teams with their members.
- Leaderboard approach: Add up activity points per team, sort from highest to lowest, and return `teamName`, `totalPoints`, and a 1-based `rank`.
- Workout suggestions approach: Look up the seeded user by email (404 if not found). The first suggestion's `focus` matches the user's goal or recent activity, with a `reason` explaining why.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`. A failure means a model or seed data doesn't match the schema contract.
- API command: `npm run test:api --prefix octofit-tracker/backend`. A failure means a route's status, validation, or response shape is off contract.
- Frontend command: `npm test --prefix octofit-tracker/frontend`. A failure means a page is missing its data, empty, or error-alert state.
- Backend build command: `npm run build --prefix octofit-tracker/backend`. A failure means TypeScript compile errors in the logic tier.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`. A failure means type or bundling errors in the presentation tier.

## Final Verification Results

- Backend data contract tests: 5/5 passed
- Backend API contract tests: 4/4 passed
- Frontend contract tests: 15/15 passed
- Backend production build: passed
- Frontend production build: passed
- Manual integration verification: Activities, Teams, Leaderboard, and Workout suggestions
- Error handling: verified visible HTTP 502 error state and successful recovery after restarting the backend