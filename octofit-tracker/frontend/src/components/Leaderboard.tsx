import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type LeaderboardEntry = {
  teamName?: unknown;
  totalPoints?: unknown;
  rank?: unknown;
};

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ leaderboard?: LeaderboardEntry[] }>('/api/leaderboard')
      .then((data) => {
        if (!active) return;
        setLeaderboard(Array.isArray(data.leaderboard) ? data.leaderboard : []);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setError(reason instanceof Error ? reason.message : 'Unable to load data');
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        <p>Compare team point totals.</p>
        {error && <p className="alert alert-danger" role="alert">Unable to load Leaderboard: {error}</p>}
        {!error && leaderboard === null && <p role="status">Loading leaderboard...</p>}
        {!error && leaderboard !== null && leaderboard.length === 0 && <p>No leaderboard rankings or scores found.</p>}
        {!error && leaderboard !== null && leaderboard.length > 0 && (
          <ul className="list-group list-group-flush">
            {leaderboard.map((entry, index) => (
              <li className="list-group-item" key={index}>
                <strong>{String(entry.teamName)}</strong> - {String(entry.totalPoints)} points (rank {String(entry.rank)})
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
