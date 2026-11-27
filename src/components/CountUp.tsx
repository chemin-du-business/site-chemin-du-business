import { useEffect, useRef, useState } from 'react';

// Compteur animé : défile de 0 jusqu'à la valeur exacte (format « 9,1 » conservé).
const CountUp = ({ value, duration = 1400 }: { value: string | number; duration?: number }) => {
  const final = String(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(final);

  useEffect(() => {
    const element = ref.current;
    const target = Number(final.replace(',', '.'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!element || Number.isNaN(target) || reduced) {
      setText(final);
      return;
    }
    const decimals = final.split(',')[1]?.length ?? 0;
    let frame = 0;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setText(progress < 1 ? (target * eased).toFixed(decimals).replace('.', ',') : final);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      // Garantit la valeur exacte même si l'onglet est en arrière-plan.
      timer = window.setTimeout(() => setText(final), duration + 200);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [final, duration]);

  return <span ref={ref}>{text}</span>;
};

export default CountUp;
