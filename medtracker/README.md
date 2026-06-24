# MedTracker — Medication Reminder

A full-stack web app for keeping track of medications and their daily schedule.
Built with **React (Vite)** on the front end and a **Node / Express** REST API
on the back end.

## What it does

- Add medications with a dosage, one or more daily times, and notes
- See **today's schedule** as a time-ordered checklist
- Mark each dose as taken; the dashboard updates live
- A summary bar showing medications, doses today, taken, and remaining
- Full CRUD on medications

## Tech stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Frontend | React, Vite, plain CSS        |
| Backend  | Node.js, Express              |
| Data     | In-memory store (see roadmap) |
| Tooling  | Git, npm                      |

## Running it locally

You need Node.js (v18+).

**1. Start the backend** (terminal 1):
```bash
cd server
npm install
npm start
# API runs on http://localhost:4000
```

**2. Start the frontend** (terminal 2):
```bash
cd client
npm install
npm run dev
# App runs on http://localhost:5173
```

## Project structure

```
medtracker/
├── server/
│   ├── index.js      # Express API + in-memory data
│   └── package.json
└── client/
    ├── src/
    │   ├── api.js          # all backend calls
    │   ├── App.jsx         # main layout + state
    │   ├── components/     # UI pieces
    │   └── main.jsx
    └── package.json
```

## How it works (quick tour)

- `server/index.js` keeps medications in an array. Each med has a list of times.
  The `/api/today` route expands those into individual dose entries and flags
  which have been taken today (tracked in a separate `takenLog`).
- `client/src/App.jsx` loads meds, today's schedule, and stats on mount, then
  passes them to child components. When you mark a dose taken, it calls the API
  and refreshes.

## Roadmap

- [ ] Replace the in-memory store with a database (SQLite is a simple start)
- [ ] Browser notifications when a dose is due
- [ ] A proper time-picker instead of comma-separated text
- [ ] Weekly adherence view / history
- [ ] Form validation and friendlier error messages
- [ ] Tests for the API endpoints
- [ ] Deployment

## What I'd improve

(Add your own honest notes here as you extend it — e.g. data resets on restart
until persistence is added; no auth yet so it's single-user.)
