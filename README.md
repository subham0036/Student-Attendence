# Student Attendance (MERN)

Full-stack attendance app:

- **M**ongoDB stores students and daily attendance sheets
- **E**xpress exposes REST APIs
- **R**eact (Vite) is the SPA UI
- **N**ode runs the backend

The original static prototype is preserved in `legacy-static/`.

## Prerequisites

1. Node.js (v18+)
2. MongoDB running locally (`mongod`) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

## Setup

From the repo root:

```bash
npm run install:all
```

Create `server/.env` from the example:

```bash
cp server/.env.example server/.env
# edit MONGO_URI if needed (Atlas URI works here too)
```

Start MongoDB, then seed sample students:

```bash
npm run seed
```

## Run development

Starts API on port **5000** and React on **5173** (proxies `/api` to Express):

```bash
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

## REST API (for Postman)

Base URL: `http://localhost:5000`

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/health` | Sanity check |
| GET | `/api/students` | List students |
| POST | `/api/students` | Add student (`rollNo`, `name`, `className`, `guardian`, `phone`) |
| GET | `/api/attendance/date/YYYY-MM-DD` | Today's sheet defaults or saved rows |
| PUT | `/api/attendance/date/YYYY-MM-DD` | Upsert `{ "entries": [{ "studentId": "<MongoId>", "status": "Present\|Late\|Absent" }] }` |
| GET | `/api/stats/dashboard` | KPIs + recent activity |
| GET | `/api/stats/reports` | Bars + totals |

Example **PUT** body in Postman (use real `_id` values from GET students):

```json
{
  "entries": [
    { "studentId": "PUT_OBJECT_ID_HERE", "status": "Present" },
    { "studentId": "PUT_OBJECT_ID_HERE", "status": "Late" }
  ]
}
```

## Production build

```bash
npm run build --prefix client
```

Serve `client/dist/` with any static host; point API `VITE_` proxy is dev-only—in production configure your API URL (e.g. env + `fetch` base) or reverse proxy nginx.

## Repo layout

```
client/           React app (Vite)
server/           Express + Mongoose
legacy-static/    earlier HTML/CSS/JS version
linkedin-*.png    optional screenshots
```
