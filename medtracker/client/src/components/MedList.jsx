/*
 * MedList — shows every medication with its schedule, and lets you delete one.
 */
export default function MedList({ meds, onDelete }) {
  if (meds.length === 0) return null;

  return (
    <section className="card">
      <h2>All medications</h2>
      <ul className="med-list">
        {meds.map((med) => (
          <li key={med.id} className="med-item">
            <div className="med-main">
              <strong>{med.name}</strong>
              <small>
                {med.dosage} · {med.times.join(', ')}
                {med.notes ? ` · ${med.notes}` : ''}
              </small>
            </div>
            <button className="danger" onClick={() => onDelete(med.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
