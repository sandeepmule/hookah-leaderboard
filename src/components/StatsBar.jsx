import { getPoints, getTotalHours } from '../data';

export default function StatsBar({ members }) {
  const totalVisits = members.reduce((s, m) => s + m.visits.length, 0);
  const totalHrs = members.reduce((s, m) => s + parseFloat(getTotalHours(m)), 0).toFixed(0);
  const topScorer = [...members].sort((a, b) => getPoints(b) - getPoints(a))[0];

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Members" value={members.length} icon="👥" />
        <StatCard label="Total Visits" value={totalVisits} icon="🚪" />
        <StatCard label="Hours Smoked" value={`${totalHrs}h`} icon="⏱️" />
        <StatCard label="Top Dog" value={topScorer?.name || '-'} icon="👑" />
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-lounge-700/60 backdrop-blur-sm border border-lounge-600/50 rounded-2xl p-4 text-center hover:border-purple-500/30 transition-all">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-bold font-space text-white">{value}</div>
      <div className="text-xs text-smoke-400 mt-0.5">{label}</div>
    </div>
  );
}
