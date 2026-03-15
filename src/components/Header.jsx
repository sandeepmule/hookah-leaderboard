export default function Header({ onAddMember, onReset }) {
  return (
    <header className="relative z-10 pt-8 pb-6 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-3 animate-float">💨</div>
        <h1 className="text-4xl md:text-5xl font-extrabold font-space tracking-tight">
          <span className="bg-gradient-to-r from-purple-400 via-ember-400 to-rose-400 bg-clip-text text-transparent">
            Hookah Leaderboard
          </span>
        </h1>
        <p className="mt-2 text-smoke-400 text-lg font-light">
          Who&apos;s the ultimate cloud chaser?
        </p>
        <div className="flex justify-center gap-3 mt-5">
          <button
            onClick={onAddMember}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-medium text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-purple-600/25"
          >
            + Add Member
          </button>
          <button
            onClick={onReset}
            className="px-5 py-2.5 bg-lounge-600 hover:bg-lounge-500 text-smoke-300 rounded-xl font-medium text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            Reset Data
          </button>
        </div>
      </div>
    </header>
  );
}
