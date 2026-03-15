export default function SmokeBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-lounge-900 via-lounge-800 to-lounge-900" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-ember-400/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-purple-500/3 rounded-full blur-3xl animate-float" />
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-smoke-400/10 blur-xl"
          style={{
            width: `${30 + Math.random() * 40}px`,
            height: `${30 + Math.random() * 40}px`,
            left: `${10 + i * 15}%`,
            bottom: '10%',
            animationDelay: `${i * 0.5}s`,
            animation: `smoke-rise ${3 + Math.random() * 2}s ease-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
