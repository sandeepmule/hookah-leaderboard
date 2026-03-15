const RANKS = [
  { minPoints: 0, title: 'Rookie Puffer', emoji: '🌱', color: '#94a3b8' },
  { minPoints: 50, title: 'Cloud Apprentice', emoji: '☁️', color: '#2dd4bf' },
  { minPoints: 120, title: 'Smoke Connoisseur', emoji: '🎩', color: '#60a5fa' },
  { minPoints: 250, title: 'Hookah Veteran', emoji: '⚔️', color: '#c084fc' },
  { minPoints: 400, title: 'Cloud Sultan', emoji: '👑', color: '#f59e0b' },
  { minPoints: 600, title: 'Hookah Legend', emoji: '🔱', color: '#f43f5e' },
  { minPoints: 1000, title: 'Smoke God', emoji: '💨', color: '#ff6b6b' },
];

const LOUNGE_NAMES = [
  'Lava',
  'Layali',
  'Desert Kings',
];

const AVATARS = ['🧔', '😎', '🤙', '💃', '🎯', '🔥', '🎭', '🦁', '🐺', '👨‍💻', '🧑‍🚀', '🥷', '🕶️', '🎸', '🏏'];

export function getPoints(member) {
  const visitPoints = member.visits.length * 15;
  const totalHours = member.visits.reduce((sum, v) => sum + v.durationMinutes, 0) / 60;
  const timePoints = Math.floor(totalHours * 8);
  return visitPoints + timePoints;
}

export function getRank(points) {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (points >= r.minPoints) rank = r;
  }
  return rank;
}

export function getNextRank(points) {
  for (const r of RANKS) {
    if (points < r.minPoints) return r;
  }
  return null;
}

export function getProgressToNext(points) {
  const current = getRank(points);
  const next = getNextRank(points);
  if (!next) return 100;
  const range = next.minPoints - current.minPoints;
  const progress = points - current.minPoints;
  return Math.min(100, Math.floor((progress / range) * 100));
}

export function getTotalHours(member) {
  return (member.visits.reduce((sum, v) => sum + v.durationMinutes, 0) / 60).toFixed(1);
}

export function getStreak(member) {
  if (member.visits.length === 0) return 0;
  const weeks = new Set();
  member.visits.forEach(v => {
    const d = new Date(v.date);
    const weekStart = new Date(d);
    weekStart.setDate(d.getDate() - d.getDay());
    weeks.add(weekStart.toDateString());
  });
  const sorted = [...weeks].map(w => new Date(w)).sort((a, b) => b - a);
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const diff = (sorted[i - 1] - sorted[i]) / 86400000;
    if (diff <= 8) streak++;
    else break;
  }
  return streak;
}

export { RANKS, LOUNGE_NAMES, AVATARS };
