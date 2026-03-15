import { getPoints, getRank, getNextRank, getProgressToNext, getTotalHours, getStreak } from '../data';

const PODIUM_STYLES = {
  0: {
    border: 'border-ember-400/50',
    glow: 'shadow-lg shadow-ember-400/10',
    badge: 'bg-gradient-to-br from-amber-400 to-amber-600',
    badgeText: 'text-black',
    crown: true,
  },
  1: {
    border: 'border-smoke-300/30',
    glow: 'shadow-lg shadow-smoke-300/5',
    badge: 'bg-gradient-to-br from-gray-300 to-gray-500',
    badgeText: 'text-black',
    crown: false,
  },
  2: {
    border: 'border-amber-700/40',
    glow: 'shadow-lg shadow-amber-700/5',
    badge: 'bg-gradient-to-br from-amber-700 to-amber-900',
    badgeText: 'text-white',
    crown: false,
  },
};

export default function LeaderboardCard({ member, index, onCheckIn, onViewProfile }) {
  const points = getPoints(member);
  const rank = getRank(points);
  const nextRank = getNextRank(points);
  const progress = getProgressToNext(points);
  const hours = getTotalHours(member);
  const streak = getStreak(member);
  const podium = PODIUM_STYLES[index];
  const isTop3 = index < 3;

  return (
    <div
      className={`
        animate-fade-in-up relative group
        bg-lounge-700/50 backdrop-blur-sm border rounded-2xl p-4 md:p-5
        transition-all duration-300 hover:bg-lounge-700/80 hover:scale-[1.01]
        ${isTop3 ? `${podium.border} ${podium.glow}` : 'border-lounge-600/40'}
      `}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {index === 0 && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl animate-crown z-10">👑</div>
      )}

      <div className="flex items-center gap-4">
        <div
          className={`
            flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm
            ${isTop3 ? `${podium.badge} ${podium.badgeText}` : 'bg-lounge-600 text-smoke-300'}
          `}
        >
          #{index + 1}
        </div>

        <button
          onClick={() => onViewProfile(member)}
          className="flex-shrink-0 w-14 h-14 rounded-2xl bg-lounge-600/80 flex items-center justify-center text-3xl hover:scale-110 transition-transform cursor-pointer border-2 border-transparent hover:border-purple-500/50"
        >
          {member.avatar}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => onViewProfile(member)}
              className="font-bold text-lg text-white hover:text-purple-400 transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              {member.name}
            </button>
            <span
              className="text-xs px-2.5 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: `${rank.color}20`, color: rank.color }}
            >
              {rank.emoji} {rank.title}
            </span>
          </div>

          <div className="flex items-center gap-4 mt-1.5 text-sm text-smoke-400">
            <span>🚪 {member.visits.length} visits</span>
            <span>⏱️ {hours}h</span>
            {streak > 1 && <span>🔥 {streak}w streak</span>}
          </div>

          {nextRank && (
            <div className="mt-2.5">
              <div className="flex justify-between text-xs text-smoke-400 mb-1">
                <span>{points} pts</span>
                <span>{nextRank.emoji} {nextRank.title} at {nextRank.minPoints}</span>
              </div>
              <div className="h-1.5 bg-lounge-600 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, ${rank.color}, ${nextRank.color})`,
                  }}
                />
              </div>
            </div>
          )}
          {!nextRank && (
            <div className="mt-2 text-xs font-medium" style={{ color: rank.color }}>
              ✨ {points} pts — MAX RANK ACHIEVED
            </div>
          )}
        </div>

        <div className="flex-shrink-0 text-right hidden sm:block">
          <div className="text-2xl font-extrabold font-space" style={{ color: rank.color }}>
            {points}
          </div>
          <div className="text-xs text-smoke-400">points</div>
        </div>

        <button
          onClick={() => onCheckIn(member)}
          className="flex-shrink-0 px-4 py-2 bg-purple-600/80 hover:bg-purple-500 text-white rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-purple-600/20"
        >
          Check In
        </button>
      </div>
    </div>
  );
}
