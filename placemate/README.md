# PlaceMate — Campus Placement Tracker

MERN capstone starter for Web Dev III. Students can register, maintain profile details, browse placement drives, check eligibility while applying, and track their application status. Admin routes allow drive management and application-status updates through the API.

## Stack
- React + Vite (frontend)
- Node.js + Express (REST API)
- MongoDB + Mongoose
- JWT authentication, bcrypt password hashing

## Requirements
Node.js 18+ and a running MongoDB instance (local or MongoDB Atlas).

## Run locally
1. In `server`, copy `.env.example` to `.env`, then set `MONGO_URI` and a long random `JWT_SECRET`.
2. Install and seed backend:
   ```bash
   cd server
   npm install
   npm run seed
   npm run dev
   ```
   Seed creates sample placement drives and a demo admin account (`admin@placemate.demo` / `ChangeMe123!`). Change the demo password immediately before using outside local demo. Seed examples are fictional.
3. In a new terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
4. Open the Vite URL shown (normally http://localhost:5173).

## Frontend environment
Create `client/.env` when deployed or using another API host:
```
VITE_API_URL=https://your-backend-host/api
```
Default local API is `http://localhost:5000/api`.

## API routes
- `POST /api/auth/register` — `{name,email,password}`
- `POST /api/auth/login` — `{email,password}`
- `GET /api/auth/me` — protected
- `GET /api/drives?search=` — protected
- `POST /api/drives` — admin; create drive
- `PATCH /api/drives/:id` — admin; edit drive
- `DELETE /api/drives/:id` — admin; remove drive
- `POST /api/drives/:id/apply` — protected; server checks CGPA, branch and backlog eligibility
- `PUT /api/students/profile` — protected; `{branch,cgpa,backlogs}`
- `GET /api/students/applications` — protected
- `GET /api/students/stats` — admin statistics
- `GET /api/students/applications/all` — admin list
- `PATCH /api/students/applications/:id` — admin; set status to Applied, Shortlisted, Interview, Selected, Rejected

## Deployment outline
- MongoDB: provision MongoDB Atlas database and use its connection string.
- Backend: deploy `server` folder to Render/Railway/Fly/etc. Set `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` environment variables. The backend start command is `npm start`.
- Frontend: deploy `client` folder to Vercel/Netlify. Build command `npm run build`, output directory `dist`; set `VITE_API_URL` to deployed backend URL ending in `/api`.
- Set CORS `CLIENT_URL` to the deployed frontend origin.


## Notes / next improvements
This starter is suitable for a student demo, not production security. For production, add refresh tokens, password reset, rate limiting, stricter validation, audit logs, admin provisioning, pagination, and secure cookie-based token handling. Admin drive creation and application status endpoints are included but the starter UI is student-facing; use Postman or build an admin dashboard for those operations.
