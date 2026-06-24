/*
 * TodaySchedule — the heart of the app: today's doses in time order, each with
 * a "Mark taken" button (or a tick if already taken).
 */
export default function TodaySchedule({ schedule, onTaken }) {
  if (schedule.length === 0) {
    return (
      <section className="card">
        <h2>Today</h2>
        <p className="empty">No doses scheduled. Add a medication below.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Today&rsquo;s schedule</h2>
      <ul className="dose-list">
        {schedule.map((dose) => (
          // key combines med id + time because one med can appear at several times
          <li
            key={`${dose.medId}-${dose.time}`}
            className={dose.taken ? 'dose taken' : 'dose'}
          >
            <span className="dose-time">{dose.time}</span>
            <span className="dose-info">
              <strong>{dose.name}</strong>
              <small>
                {dose.dosage}
                {dose.notes ? ` · ${dose.notes}` : ''}
              </small>
            </span>
            {dose.taken ? (
              <span className="dose-done">✓ Taken</span>
            ) : (
              <button onClick={() => onTaken(dose.medId, dose.time)}>
                Mark taken
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
