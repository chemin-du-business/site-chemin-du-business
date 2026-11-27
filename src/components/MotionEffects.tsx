import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Effets globaux : halos animés, barre de progression, apparition au défilement.
const MotionEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--cdb-scroll', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const targets = new Set<HTMLElement>();
    document
      .querySelectorAll<HTMLElement>('main section:not(.hero-cdb) .section-container > *, main section:not(.hero-cdb) .grid > *')
      .forEach((element) => {
        // Pas d'animation imbriquée : un bloc déjà suivi suffit.
        if (element.matches('.grid') || element.querySelector('.grid')) return;
        if ([...targets].some((parent) => parent.contains(element))) return;
        targets.add(element);
      });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.dataset.reveal = 'visible';
          // On libère l'élément ensuite pour que les effets au survol fonctionnent.
          timers.push(window.setTimeout(() => element.removeAttribute('data-reveal'), 1300));
        });
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' },
    );

    targets.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.85) return;
      const index = element.parentElement ? [...element.parentElement.children].indexOf(element) : 0;
      element.style.setProperty('--cdb-delay', `${Math.min(index, 4) * 90}ms`);
      element.dataset.reveal = 'hidden';
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      targets.forEach((element) => element.removeAttribute('data-reveal'));
    };
  }, [pathname]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="cdb-orb -left-40 top-1/4 h-[480px] w-[480px] bg-violet-600" />
      <div className="cdb-orb -right-40 top-2/3 h-[420px] w-[420px] bg-orange-500" style={{ animationDelay: '-7s' }} />
      <div className="cdb-orb left-1/3 -bottom-40 h-[380px] w-[380px] bg-fuchsia-600" style={{ animationDelay: '-12s' }} />
    </div>
  );
};

export default MotionEffects;
