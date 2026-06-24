/*
 * App.jsx — main component. Owns state, loads data on mount, and passes data +
 * handlers down to the presentational child components.
 */

import { useState, useEffect } from 'react';
import * as api from './api';
import StatsBar from './components/StatsBar';
import TodaySchedule from './components/TodaySchedule';
import AddMedForm from './components/AddMedForm';
import MedList from './components/MedList';

export default function App() {
  const [meds, setMeds] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      const [medsData, todayData, statsData] = await Promise.all([
        api.getMeds(),
        api.getToday(),
        api.getStats(),
      ]);
      setMeds(medsData);
      setSchedule(todayData);
      setStats(statsData);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleAdd(med) {
    await api.addMed(med);
    refresh();
  }

  async function handleDelete(id) {
    await api.deleteMed(id);
    refresh();
  }

  async function handleTaken(id, time) {
    try {
      await api.markTaken(id, time);
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>MedTracker</h1>
        <p className="subtitle">Your medications, organised by the day.</p>
      </header>

      {error && <div className="banner error">{error}</div>}

      {stats && <StatsBar stats={stats} />}

      {loading ? (
        <p>Loading…</p>
      ) : (
        <>
          <TodaySchedule schedule={schedule} onTaken={handleTaken} />
          <AddMedForm onAdd={handleAdd} />
          <MedList meds={meds} onDelete={handleDelete} />
        </>
      )}

      <footer className="app-footer">
        Built by Samira Ouarssas · React + Express
      </footer>
    </div>
  );
}
