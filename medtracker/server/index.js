/*
 * MedTracker — API server
 * ------------------------
 * A small Express REST API for tracking medications and their daily schedules.
 *
 * Data is held IN MEMORY to keep the first version simple — it resets on
 * restart. Replacing this with a real database (e.g. SQLite) is the first
 * roadmap item.
 *
 * Endpoints:
 *   GET    /api/meds              -> list all medications
 *   POST   /api/meds              -> add a medication
 *   PUT    /api/meds/:id           -> update a medication
 *   DELETE /api/meds/:id           -> remove a medication
 *   POST   /api/meds/:id/taken     -> log a dose as taken for today
 *   GET    /api/today              -> today's schedule (each dose + taken status)
 *   GET    /api/stats              -> dashboard summary numbers
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// ---- In-memory data ---------------------------------------------------------
// Each medication has a list of times (24h "HH:MM") it should be taken.
let meds = [
  { id: 1, name: 'Metformin 500mg', dosage: '1 tablet', times: ['08:00', '20:00'], notes: 'With food' },
  { id: 2, name: 'Vitamin D 1000IU', dosage: '1 capsule', times: ['09:00'], notes: '' },
  { id: 3, name: 'Atorvastatin 20mg', dosage: '1 tablet', times: ['21:00'], notes: 'At night' },
];

// A log of taken doses: { medId, time, date (YYYY-MM-DD) }
let takenLog = [];

let nextMedId = 4;

// ---- Helpers ----------------------------------------------------------------
function todayStr() {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}

// Was a specific dose (med + time) already taken today?
function wasTaken(medId, time) {
  const today = todayStr();
  return takenLog.some(
    (l) => l.medId === medId && l.time === time && l.date === today
  );
}

// Build today's schedule: one entry per medication per scheduled time.
function buildTodaySchedule() {
  const schedule = [];
  for (const med of meds) {
    for (const time of med.times) {
      schedule.push({
        medId: med.id,
        name: med.name,
        dosage: med.dosage,
        notes: med.notes,
        time,
        taken: wasTaken(med.id, time),
      });
    }
  }
  // Sort by time so the day reads top-to-bottom.
  schedule.sort((a, b) => a.time.localeCompare(b.time));
  return schedule;
}

// ---- Routes -----------------------------------------------------------------

app.get('/api/meds', (req, res) => {
  res.json(meds);
});

app.post('/api/meds', (req, res) => {
  const { name, dosage, times, notes } = req.body;
  if (!name || !Array.isArray(times) || times.length === 0) {
    return res.status(400).json({ error: 'name and at least one time are required' });
  }
  const med = {
    id: nextMedId++,
    name,
    dosage: dosage || '',
    times,
    notes: notes || '',
  };
  meds.push(med);
  res.status(201).json(med);
});

app.put('/api/meds/:id', (req, res) => {
  const id = Number(req.params.id);
  const med = meds.find((m) => m.id === id);
  if (!med) return res.status(404).json({ error: 'medication not found' });

  const { name, dosage, times, notes } = req.body;
  if (name != null) med.name = name;
  if (dosage != null) med.dosage = dosage;
  if (Array.isArray(times)) med.times = times;
  if (notes != null) med.notes = notes;

  res.json(med);
});

app.delete('/api/meds/:id', (req, res) => {
  const id = Number(req.params.id);
  const before = meds.length;
  meds = meds.filter((m) => m.id !== id);
  if (meds.length === before) return res.status(404).json({ error: 'medication not found' });
  // Also clear any taken-logs for it.
  takenLog = takenLog.filter((l) => l.medId !== id);
  res.status(204).end();
});

// Mark a dose taken for today
app.post('/api/meds/:id/taken', (req, res) => {
  const id = Number(req.params.id);
  const { time } = req.body;
  const med = meds.find((m) => m.id === id);
  if (!med) return res.status(404).json({ error: 'medication not found' });
  if (!med.times.includes(time)) {
    return res.status(400).json({ error: 'that time is not scheduled for this medication' });
  }
  if (!wasTaken(id, time)) {
    takenLog.push({ medId: id, time, date: todayStr() });
  }
  res.json({ medId: id, time, taken: true });
});

// Today's schedule
app.get('/api/today', (req, res) => {
  res.json(buildTodaySchedule());
});

// Dashboard stats
app.get('/api/stats', (req, res) => {
  const schedule = buildTodaySchedule();
  const totalDoses = schedule.length;
  const takenDoses = schedule.filter((d) => d.taken).length;
  res.json({
    totalMeds: meds.length,
    dosesToday: totalDoses,
    dosesTaken: takenDoses,
    dosesRemaining: totalDoses - takenDoses,
  });
});

app.listen(PORT, () => {
  console.log(`MedTracker API running on http://localhost:${PORT}`);
});
