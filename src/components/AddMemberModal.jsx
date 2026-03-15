import { useState } from 'react';
import { AVATARS } from '../data';

export default function AddMemberModal({ onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.length < 10) return;
    onSubmit({ name: name.trim(), avatar, phone: phone.replace(/\D/g, '') });
  };

  const formatPhone = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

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

        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🆕</div>
          <h2 className="text-2xl font-bold font-space text-white">Add Member</h2>
          <p className="text-smoke-400 text-sm mt-1">New challenger approaches!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-smoke-300 mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter name..."
              required
              autoFocus
              className="w-full px-4 py-3 bg-lounge-700 border border-lounge-600 rounded-xl text-white placeholder-smoke-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-smoke-300 mb-2">
              📱 Phone Number
            </label>
            <input
              type="tel"
              value={formatPhone(phone)}
              onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="(512) 555-1234"
              required
              className="w-full px-4 py-3 bg-lounge-700 border border-lounge-600 rounded-xl text-white placeholder-smoke-400 focus:outline-none focus:border-purple-500 transition-colors tracking-wider"
            />
            <p className="text-xs text-smoke-400 mt-1.5">
              🔒 Used to verify check-ins. Only last 4 digits needed to check in.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-smoke-300 mb-2">Avatar</label>
            <div className="grid grid-cols-5 gap-2">
              {AVATARS.map(a => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAvatar(a)}
                  className={`text-2xl p-2 rounded-xl cursor-pointer transition-all border-2 ${
                    avatar === a
                      ? 'bg-purple-600/30 border-purple-500 scale-110'
                      : 'bg-lounge-700 border-transparent hover:bg-lounge-600'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!name.trim() || phone.replace(/\D/g, '').length < 10}
            className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white rounded-xl font-bold text-base transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg shadow-purple-600/30 border-none disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            👥 Add to Squad
          </button>
        </form>
      </div>
    </div>
  );
}
