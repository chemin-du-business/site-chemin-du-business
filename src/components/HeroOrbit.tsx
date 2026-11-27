// Visuel animé de l'accueil : logo flottant entouré d'orbites.
const chips = [
  { label: 'WordPress', position: 'left-0 top-10', delay: '0s' },
  { label: 'Python', position: 'right-0 top-1/3', delay: '-2s' },
  { label: 'Évaluation Tosa', position: 'left-6 bottom-8', delay: '-4s' },
];

// className permet de choisir sur quels écrans l'afficher.
const HeroOrbit = ({ className = 'hidden lg:block' }: { className?: string }) => (
  <div className={`relative mx-auto aspect-square w-full max-w-[400px] ${className}`} aria-hidden="true">
    <div className="absolute inset-4 rounded-full border border-white/10 animate-[cdb-spin_26s_linear_infinite]">
      <span className="absolute left-1/2 -top-1.5 h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_18px_4px_rgba(167,139,250,0.8)]" />
    </div>
    <div className="absolute inset-16 rounded-full border border-dashed border-white/15 animate-[cdb-spin_18s_linear_infinite_reverse]">
      <span className="absolute left-1/2 -bottom-1.5 h-3 w-3 rounded-full bg-orange-400 shadow-[0_0_18px_4px_rgba(251,146,60,0.8)]" />
    </div>
    <div className="absolute inset-24 rounded-full bg-gradient-to-tr from-violet-600/60 to-orange-500/50 blur-3xl" />
    <div className="absolute inset-0 grid place-items-center">
      <img src="/logo-icon.png" alt="" className="float-slow w-44 rounded-[22%] shadow-[0_30px_80px_-20px_rgba(139,92,246,0.85)]" />
    </div>
    {chips.map((chip) => (
      <span
        key={chip.label}
        style={{ animationDelay: chip.delay }}
        className={`float-slow absolute ${chip.position} rounded-full border border-white/15 bg-[#0b0b12]/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur`}
      >
        {chip.label}
      </span>
    ))}
  </div>
);

export default HeroOrbit;
