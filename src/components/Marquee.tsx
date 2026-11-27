// Bandeau défilant sous le héros.
const items = ['WordPress', 'Python', 'Évaluation Tosa', 'Distanciel', 'Financement CPF', 'Accessibilité', 'Pratique et autonomie'];

const Marquee = () => (
  <div className="overflow-hidden border-b border-white/[0.07] bg-white/[0.02] py-4" aria-hidden="true">
    <div className="flex w-max animate-[cdb-marquee_32s_linear_infinite]">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0">
          {[...items, ...items].map((item, index) => (
            <span key={index} className="flex items-center whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-white/60">
              <span className="px-6">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-cdb" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
