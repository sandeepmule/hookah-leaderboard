import { useState } from 'react';
import { LOUNGE_NAMES } from '../data';

export default function CheckInModal({ member, onClose, onSubmit }) {
  const [step, setStep] = useState('verify');
  const [pin, setPin] = useState(['', '', '', '']);
  const [pinError, setPinError] = useState(false);
  const [shake, setShake] = useState(false);

  const [lounge, setLounge] = useState(LOUNGE_NAMES[0]);
  const [customLounge, setCustomLounge] = useState('');
  const [duration, setDuration] = useState(90);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [useCustom, setUseCustom] = useState(false);

  const last4 = member.phone?.slice(-4) || '0000';

  const handlePinChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    if (value && !/^\d$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setPinError(false);

    if (value && index < 3) {
      const next = document.getElementById(`pin-${index + 1}`);
      next?.focus();
    }

    if (newPin.every(d => d !== '')) {
      const entered = newPin.join('');
      if (entered === last4) {
        setTimeout(() => setStep('checkin'), 200);
      } else {
        setPinError(true);
        setShake(true);
        setTimeout(() => setShake(false), 500);
        setTimeout(() => {
          setPin(['', '', '', '']);
          document.getElementById('pin-0')?.focus();
        }, 800);
      }
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      const prev = document.getElementById(`pin-${index - 1}`);
      prev?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      id: `${member.id}-${Date.now()}`,
      lounge: useCustom ? customLounge : lounge,
      date: new Date(date).toISOString(),
      durationMinutes: duration,
    });
  };

  const presetDurations = [30, 60, 90, 120, 180];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative bg-lounge-800 border border-lounge-600/60 rounded-3xl p-6 md:p-8 w-full max-w-md animate-fade-in-up shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-smoke-400 hover:text-white text-xl cursor-pointer bg-transparent border-none"
        >
          ✕
        </button>

        {step === 'verify' && (
          <div className="text-center">
            <div className="text-5xl mb-3">{member.avatar}</div>
            <h2 className="text-2xl font-bold font-space text-white">
              Verify it&apos;s you, {member.name}
            </h2>
            <p className="text-smoke-400 text-sm mt-2 mb-8">
              Enter the last 4 digits of your phone number
            </p>

            <div
              className={`flex justify-center gap-3 mb-6 transition-transform ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
              style={shake ? { animation: 'shake 0.4s ease-in-out' } : {}}
            >
              {pin.map((digit, i) => (
                <input
                  key={i}
                  id={`pin-${i}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handlePinChange(i, e.target.value)}
                  onKeyDown={e => handlePinKeyDown(i, e)}
                  autoFocus={i === 0}
                  className={`w-14 h-16 text-center text-2xl font-bold font-space rounded-xl border-2 bg-lounge-700 text-white focus:outline-none transition-all ${
                    pinError
                      ? 'border-rose-500 bg-rose-500/10'
                      : digit
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-lounge-600 focus:border-purple-500'
                  }`}
                />
              ))}
            </div>

            {pinError && (
              <p className="text-rose-400 text-sm font-medium animate-fade-in-up">
                Wrong digits. Try again!
              </p>
            )}

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-smoke-400">
              <span>🔒</span>
              <span>Phone: ••••••{last4}</span>
            </div>
          </div>
        )}

        {step === 'checkin' && (
          <>
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">✅</div>
              <h2 className="text-2xl font-bold font-space text-white">
                Verified! Log Session
              </h2>
              <p className="text-smoke-400 text-sm mt-1">{member.avatar} {member.name}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-smoke-300 mb-2">Lounge</label>
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setUseCustom(false)}
                    className={`flex-1 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-all border-none ${!useCustom ? 'bg-purple-600 text-white' : 'bg-lounge-600 text-smoke-400'}`}
                  >
                    Popular
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseCustom(true)}
                    className={`flex-1 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-all border-none ${useCustom ? 'bg-purple-600 text-white' : 'bg-lounge-600 text-smoke-400'}`}
                  >
                    Custom
                  </button>
                </div>
                {!useCustom ? (
                  <select
                    value={lounge}
                    onChange={e => setLounge(e.target.value)}
                    className="w-full px-4 py-3 bg-lounge-700 border border-lounge-600 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    {LOUNGE_NAMES.map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={customLounge}
                    onChange={e => setCustomLounge(e.target.value)}
                    placeholder="Enter lounge name..."
                    required={useCustom}
                    className="w-full px-4 py-3 bg-lounge-700 border border-lounge-600 rounded-xl text-white placeholder-smoke-400 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-smoke-300 mb-2">
                  Duration: <span className="text-purple-400 font-bold">{duration} min</span>
                </label>
                <div className="flex gap-2 mb-3">
                  {presetDurations.map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`flex-1 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all border-none ${
                        duration === d
                          ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                          : 'bg-lounge-600 text-smoke-400 hover:bg-lounge-500'
                      }`}
                    >
                      {d >= 60 ? `${d / 60}h` : `${d}m`}
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min="15"
                  max="300"
                  step="15"
                  value={duration}
                  onChange={e => setDuration(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-smoke-300 mb-2">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-lounge-700 border border-lounge-600 rounded-xl text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white rounded-xl font-bold text-base transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg shadow-purple-600/30 border-none"
              >
                💨 Log Session
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
