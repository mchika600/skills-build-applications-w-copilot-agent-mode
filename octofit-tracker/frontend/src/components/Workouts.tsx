import { CapabilityCard } from './CapabilityCard.js';
export default function Workouts() {
  const userEmail = 'mona@example.com';
  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      endpoint={`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`}
      collection="suggestions"
      emptyText="No workout suggestions found."
      renderItem={(suggestion) => (
        <><strong>{String(suggestion.title)}</strong>{suggestion.reason ? ` - ${String(suggestion.reason)}` : ''}</>
      )}
    />
  );
}
