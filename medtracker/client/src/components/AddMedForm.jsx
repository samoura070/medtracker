/*
 * AddMedForm — controlled form to add a medication.
 *
 * Times are entered as a comma-separated string (e.g. "08:00, 20:00") and split
 * into an array before sending. Keeping the input simple to start; a nicer
 * time-picker is a good roadmap improvement.
 */
import { useState } from 'react';

export default function AddMedForm({ onAdd }) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [times, setTimes] = useState('');
  const [notes, setNotes] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    // Turn "08:00, 20:00" into ["08:00", "20:00"], trimming blanks.
    const timeList = times
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (!name || timeList.length === 0) return;

    onAdd({ name, dosage, times: timeList, notes });

    setName('');
    setDosage('');
    setTimes('');
    setNotes('');
  }

  return (
    <section className="card">
      <h2>Add medication</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          placeholder="Name (e.g. Metformin 500mg)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Dosage (e.g. 1 tablet)"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
        />
        <input
          placeholder="Times, comma-separated (e.g. 08:00, 20:00)"
          value={times}
          onChange={(e) => setTimes(e.target.value)}
        />
        <input
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button type="submit">Add medication</button>
      </form>
    </section>
  );
}
