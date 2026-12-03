import { CapabilityCard } from './CapabilityCard.js';
export default function Leaderboard() {
  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      endpoint="/api/leaderboard"
      collection="leaderboard"
      emptyText="No leaderboard rankings or scores found."
      renderItem={(entry) => (
        <><strong>{String(entry.teamName)}</strong> - {String(entry.totalPoints)} points (rank {String(entry.rank)})</>
      )}
    />
  );
}
