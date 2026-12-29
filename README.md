
# MedTracker — Medication Tracker

A full-stack web application demonstrating how users can organise medication schedules, track daily completion and monitor progress through an interactive dashboard.

## Application Preview

![MedTracker Dashboard](dashboard.png)

## Features

- Add and remove medication entries
- Set multiple daily scheduled times
- View daily medication schedules
- Mark scheduled doses as taken
- Dashboard displaying completed and remaining doses
- REST API for managing medication records

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS, Vite |
| Backend | Node.js, Express |
| API | REST |
| Data Storage | In-memory storage |
| Tools | Git, GitHub, npm |

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/samoura070/medtracker.git
cd medtracker
```

### 2. Start the backend

From the repository root:

```bash
cd medtracker/server
npm install
npm start
```

The backend runs on http://localhost:4000.

### 3. Start the frontend

Open another terminal at the repository root:

```bash
cd medtracker/client
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Project Structure

```text
medtracker/
├── README.md
└── medtracker/
    ├── client/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── App.jsx
    │   │   ├── api.js
    │   │   └── main.jsx
    │   └── package.json
    └── server/
        ├── index.js
        └── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/meds | Retrieve medications |
| POST | /api/meds | Add medication |
| PUT | /api/meds/:id | Update medication |
| DELETE | /api/meds/:id | Remove medication |
| POST | /api/meds/:id/taken | Mark a dose as taken |
| GET | /api/today | Retrieve daily schedule |
| GET | /api/stats | Retrieve dashboard statistics |

## Learning Objectives

- Component-based frontend development
- Managing application state
- Connecting a React frontend to an Express API
- Handling API requests and responses
- Building interactive dashboards

## Future Improvements

- [ ] Persistent database storage
- [ ] User authentication
- [ ] Medication editing interface
- [ ] Medication reminders and notifications
- [ ] Improved form validation
- [ ] Weekly and monthly statistics
- [ ] Automated testing
- [ ] Live deployment

## Current Limitations

This is an educational portfolio project, not a medical service. It uses sample data stored in memory, which resets when the backend restarts. It should not be used to manage real medication schedules.

## Author

**Samira Ouarssas**

- [GitHub](https://github.com/samoura070)
- [LinkedIn](https://www.linkedin.com/in/samiraouarssas)
- [Portfolio](https://samoura070.github.io/Portfolio/)
