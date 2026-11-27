// Logo + nom complet, aux couleurs communes (dégradé violet → orange).
const Brand = ({ className = '' }: { className?: string }) => (
  <span className={`flex items-center gap-3 ${className}`}>
    <img
      src="/logo-icon.png"
      alt=""
      className="h-11 w-11 shrink-0 rounded-xl shadow-[0_8px_22px_-8px_rgba(139,92,246,0.8)]"
    />
    <span className="whitespace-nowrap text-base sm:text-lg font-extrabold tracking-tight text-white">
      Chemin du <span className="text-gradient">Business</span>
    </span>
  </span>
);

export default Brand;
