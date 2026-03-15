import { useState } from 'react';
import { getPoints, getRank, getNextRank, getProgressToNext, getTotalHours, getStreak } from '../data';

export default function ProfileModal({ member, onClose, onRemove }) {
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [pin, setPin] = useState(['', '', '', '']);
  const [pinError, setPinError] = useState(false);
  const [shake, setShake] = useState(false);

  const last4 = member.phone?.slice(-4) || '0000';

  const handlePinChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    if (value && !/^\d$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setPinError(false);

    if (value && index < 3) {
      document.getElementById(`remove-pin-${index + 1}`)?.focus();
    }

    if (newPin.every(d => d !== '')) {
      const entered = newPin.join('');
      if (entered === last4) {
        onRemove(member.id);
        onClose();
      } else {
        setPinError(true);
        setShake(true);
        setTimeout(() => setShake(false), 500);
        setTimeout(() => {
          setPin(['', '', '', '']);
          document.getElementById('remove-pin-0')?.focus();
        }, 800);
      }
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      document.getElementById(`remove-pin-${index - 1}`)?.focus();
    }
  };

  const points = getPoints(member);
  const rank = getRank(points);
  const nextRank = getNextRank(points);
  const progress = getProgressToNext(points);
  const hours = getTotalHours(member);
  const streak = getStreak(member);
  const avgDuration = member.visits.length > 0
    ? Math.round(member.visits.reduce((s, v) => s + v.durationMinutes, 0) / member.visits.length)
    : 0;

  const favLounge = member.visits.length > 0
    ? Object.entries(
        member.visits.reduce((acc, v) => ({ ...acc, [v.lounge]: (acc[v.lounge] || 0) + 1 }), {})
      ).sort((a, b) => b[1] - a[1])[0][0]
    : 'None yet';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative bg-lounge-800 border border-lounge-600/60 rounded-3xl p-6 md:p-8 w-full max-w-lg animate-fade-in-up shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-smoke-400 hover:text-white text-xl cursor-pointer bg-transparent border-none"
        >
          ✕
        </button>

        <div className="text-center mb-6">
          <div className="text-7xl mb-3 animate-float">{member.avatar}</div>
          <h2 className="text-3xl font-bold font-space text-white">{member.name}</h2>
          {member.phone && (
            <div className="text-sm text-smoke-400 mt-1">
              📱 ••••••{member.phone.slice(-4)}
            </div>
          )}
          <div
            className="inline-block mt-2 text-sm px-4 py-1.5 rounded-full font-semibold"
            style={{ backgroundColor: `${rank.color}20`, color: rank.color }}
          >
            {rank.emoji} {rank.title}
          </div>
          <div className="text-4xl font-extrabold font-space mt-3" style={{ color: rank.color }}>
            {points} <span className="text-base font-normal text-smoke-400">points</span>
          </div>
        </div>

        {nextRank && (
          <div className="mb-6 px-2">
            <div className="flex justify-between text-xs text-smoke-400 mb-1">
              <span>{rank.emoji} {rank.title}</span>
              <span>{nextRank.emoji} {nextRank.title}</span>
            </div>
            <div className="h-2.5 bg-lounge-600 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${progress}%`,
                  background: `linear-gradient(90deg, ${rank.color}, ${nextRank.color})`,
                }}
              />
            </div>
            <div className="text-center text-xs text-smoke-400 mt-1">
              {nextRank.minPoints - points} points to next rank
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-6">
          <MiniStat icon="🚪" label="Total Visits" value={member.visits.length} />
          <MiniStat icon="⏱️" label="Total Hours" value={`${hours}h`} />
          <MiniStat icon="📊" label="Avg Session" value={`${avgDuration}m`} />
          <MiniStat icon="🔥" label="Week Streak" value={`${streak}w`} />
        </div>

        <div className="mb-6">
          <div className="text-sm font-medium text-smoke-300 mb-2">❤️ Favorite Lounge</div>
          <div className="bg-lounge-700/80 rounded-xl p-3 text-center text-white font-semibold">
            {favLounge}
          </div>
        </div>

        {member.visits.length > 0 && (
          <div className="mb-6">
            <div className="text-sm font-medium text-smoke-300 mb-2">📋 Recent Visits</div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {member.visits.slice(0, 8).map(v => (
                <div key={v.id} className="bg-lounge-700/60 rounded-xl p-3 flex justify-between items-center text-sm">
                  <div>
                    <div className="text-white font-medium">{v.lounge}</div>
                    <div className="text-smoke-400 text-xs">
                      {new Date(v.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                  <div className="text-purple-400 font-semibold">{v.durationMinutes}m</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!showRemoveConfirm ? (
          <button
            onClick={() => setShowRemoveConfirm(true)}
            className="w-full py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl text-sm font-medium transition-all cursor-pointer border border-rose-500/20 hover:border-rose-500/40"
          >
            Remove Member
          </button>
        ) : (
          <div className="bg-rose-500/5 border border-rose-500/20 rounded-xl p-4 animate-fade-in-up">
            <p className="text-sm text-smoke-300 text-center mb-3">
              Enter last 4 digits of phone to confirm
            </p>
            <div
              className={`flex justify-center gap-3 mb-2 transition-transform ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
              style={shake ? { animation: 'shake 0.4s ease-in-out' } : {}}
            >
              {pin.map((digit, i) => (
                <input
                  key={i}
                  id={`remove-pin-${i}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handlePinChange(i, e.target.value)}
                  onKeyDown={e => handlePinKeyDown(i, e)}
                  autoFocus={i === 0}
                  className={`w-12 h-14 text-center text-xl font-bold font-space rounded-xl border-2 bg-lounge-700 text-white focus:outline-none transition-all ${
                    pinError
                      ? 'border-rose-500 bg-rose-500/10'
                      : digit
                        ? 'border-rose-400 bg-rose-500/10'
                        : 'border-lounge-600 focus:border-rose-400'
                  }`}
                />
              ))}
            </div>
            {pinError && (
              <p className="text-rose-400 text-xs font-medium text-center animate-fade-in-up">
                Wrong digits. Try again!
              </p>
            )}
            <button
              onClick={() => { setShowRemoveConfirm(false); setPin(['', '', '', '']); setPinError(false); }}
              className="w-full mt-3 py-2 text-smoke-400 hover:text-white text-xs font-medium cursor-pointer bg-transparent border-none transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniStat({ icon, label, value }) {
  return (
    <div className="bg-lounge-700/60 rounded-xl p-3 text-center">
      <div className="text-lg">{icon}</div>
      <div className="text-lg font-bold text-white font-space">{value}</div>
      <div className="text-xs text-smoke-400">{label}</div>
    </div>
  );
}
