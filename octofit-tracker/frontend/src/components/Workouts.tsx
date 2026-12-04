import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type WorkoutSuggestion = {
  title?: unknown;
  reason?: unknown;
};

const userEmail = 'mona@example.com';

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<WorkoutSuggestion[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ suggestions?: WorkoutSuggestion[] }>(`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`)
      .then((data) => {
        if (!active) return;
        setSuggestions(Array.isArray(data.suggestions) ? data.suggestions : []);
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
        <h2 className="h4">Workout suggestions</h2>
        <p>Recommend workouts from activity patterns.</p>
        {error && <p className="alert alert-danger" role="alert">Unable to load Workout suggestions: {error}</p>}
        {!error && suggestions === null && <p role="status">Loading workout suggestions...</p>}
        {!error && suggestions !== null && suggestions.length === 0 && <p>No workout suggestions found.</p>}
        {!error && suggestions !== null && suggestions.length > 0 && (
          <ul className="list-group list-group-flush">
            {suggestions.map((suggestion, index) => (
              <li className="list-group-item" key={index}>
                <strong>{String(suggestion.title)}</strong>
                {suggestion.reason ? ` - ${String(suggestion.reason)}` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
