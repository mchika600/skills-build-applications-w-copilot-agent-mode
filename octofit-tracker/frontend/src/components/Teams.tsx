import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Team = {
  name?: unknown;
  members?: unknown;
};

export default function Teams() {
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ teams?: Team[] }>('/api/teams')
      .then((data) => {
        if (!active) return;
        setTeams(Array.isArray(data.teams) ? data.teams : []);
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
        <h2 className="h4">Teams</h2>
        <p>Manage teams and members.</p>
        {error && <p className="alert alert-danger" role="alert">Unable to load Teams: {error}</p>}
        {!error && teams === null && <p role="status">Loading teams...</p>}
        {!error && teams !== null && teams.length === 0 && <p>No teams found.</p>}
        {!error && teams !== null && teams.length > 0 && (
          <ul className="list-group list-group-flush">
            {teams.map((team, index) => (
              <li className="list-group-item" key={index}>
                <strong>{String(team.name)}</strong>
                {Array.isArray(team.members) && team.members.length > 0 ? ` - ${team.members.join(', ')}` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
