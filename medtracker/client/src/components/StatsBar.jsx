/*
 * StatsBar — the dashboard summary numbers. Presentational only.
 */
export default function StatsBar({ stats }) {
  return (
    <div className="stats-bar">
      <div className="stat">
        <span className="stat-number">{stats.totalMeds}</span>
        <span className="stat-label">Medications</span>
      </div>
      <div className="stat">
        <span className="stat-number">{stats.dosesToday}</span>
        <span className="stat-label">Doses today</span>
      </div>
      <div className="stat">
        <span className="stat-number good">{stats.dosesTaken}</span>
        <span className="stat-label">Taken</span>
      </div>
      <div className="stat">
        <span className="stat-number warn">{stats.dosesRemaining}</span>
        <span className="stat-label">Remaining</span>
      </div>
    </div>
  );
}
