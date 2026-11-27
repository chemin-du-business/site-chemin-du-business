import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Accessibility, Wallet, Calendar, Star, TrendingUp, CheckCircle, Globe, Cpu, Shield } from 'lucide-react';
import SessionCard from '@/components/SessionCard';
import HeroOrbit from '@/components/HeroOrbit';
import Marquee from '@/components/Marquee';
import CountUp from '@/components/CountUp';
import { prochainesSessions, indicateurs } from '@/data/sessions';
import { calendlyLink } from '@/data/config';

const Home = () => {
  const nextSessions = prochainesSessions.slice(0, 3);

  // Fonction pour scroll en haut de page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Chargement du CSS Calendly
    const existingLink = document.querySelector('link[href="https://assets.calendly.com/assets/external/widget.css"]');
    if (!existingLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(link);
    }

    // Chargement du script Calendly
    const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const openCalendly = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: calendlyLink,
      });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-cdb text-white py-16 lg:py-24">
        <div className="section-container grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div className="hero-enter">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 leading-[1.08]">
              Formations digitales <span className="text-gradient-anim">professionnelles et évaluées</span>
            </h1>
            <p className="text-lg lg:text-xl text-white/70 mb-8 leading-relaxed">
              Développez des compétences concrètes, immédiatement mobilisables dans votre activité professionnelle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/formations" onClick={scrollToTop} className="btn-primary text-center flex items-center justify-center gap-2">
                Découvrir les formations
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={openCalendly}
                className="btn-outline-orange text-center"
              >
                Prendre rendez-vous
              </button>
            </div>
          </div>
          <HeroOrbit />
        </div>
      </section>

      <Marquee />

      {/* Formations Section */}
      <section className="py-16 section-alt">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Nos formations
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Découvrez nos formations professionnelles, conçues pour développer des compétences concrètes et applicables rapidement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Formation WordPress */}
            <div className="card-formation">
              <div className="w-14 h-14 rounded-xl bg-violet-500/15 flex items-center justify-center mb-4">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Créer et gérer des sites web avec WordPress
              </h3>
              <span className="badge-certification mb-4 inline-block">Évaluation Tosa</span>
              <p className="text-white/70 mb-4 text-sm">
                Créez un site web professionnel et gérez-le en autonomie. Évaluation Tosa WordPress Niveau 1.
              </p>
              <div className="flex items-center gap-2 text-sm text-white/55 mb-6">
                <Calendar className="w-4 h-4" />
                <span>4 heures</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/formation-wordpress" onClick={scrollToTop} className="btn-secondary text-sm text-center py-2">
                  Voir la formation
                </Link>
              </div>
            </div>

            {/* Formation IA & Python */}
            <div className="card-formation">
              <div className="w-14 h-14 rounded-xl bg-violet-400/15 flex items-center justify-center mb-4">
                <Cpu className="w-7 h-7 text-violet-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Programmer et automatiser des tâches avec Python
              </h3>
              <span className="badge-certification mb-4 inline-block">Évaluation Tosa</span>
              <p className="text-white/70 mb-4 text-sm">
                Créez vos premiers scripts Python et automatisez des tâches simples. Évaluation Tosa Python Niveau 1.
              </p>
              <div className="flex items-center gap-2 text-sm text-white/55 mb-6">
                <Calendar className="w-4 h-4" />
                <span>4 heures</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/formation-ia-python" onClick={scrollToTop} className="btn-secondary text-sm text-center py-2">
                  Voir la formation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indicateurs Section */}
      <section className="py-16 section-plain">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Nos indicateurs de résultats
            </h2>
            <p className="text-white/70">
              Des résultats qui témoignent de la qualité de nos formations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-violet-600 to-violet-900 rounded-2xl p-8 text-white text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-400" />
              </div>
              <div className="text-4xl font-bold mb-2"><CountUp value={indicateurs.satisfaction} /> / 10</div>
              <p className="text-violet-100">Taux de satisfaction</p>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-rose-700 rounded-2xl p-8 text-white text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold mb-2"><CountUp value={indicateurs.niveau1Garanti} />%</div>
              <p className="text-amber-100">Niveau 1 Tosa garanti</p>
            </div>

            <div className="bg-gradient-to-br from-fuchsia-600 to-purple-900 rounded-2xl p-8 text-white text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold mb-2"><CountUp value={indicateurs.depassementNiveau1} />%</div>
              <p className="text-fuchsia-100">Taux de dépassement du Niveau 1</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <img
              src="/images/qualiopi-certification.jpg"
              alt="Certification Qualiopi - Processus certifié pour la catégorie Actions de formation - Délivrée par ICPF Certification Qualité"
              className="w-full max-w-lg mx-auto rounded-lg"
            />
          </div>

          <div className="text-center mt-8">
            <Link to="/indicateurs" onClick={scrollToTop} className="text-white hover:text-orange-400 transition-colors font-medium inline-flex items-center gap-2">
              Voir le détail des indicateurs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Accessibilité Section */}
      <section className="py-16 section-alt">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="card-cdb rounded-2xl p-8 lg:p-12 shadow-lg">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="lg:w-1/3 text-center">
                  <div className="w-20 h-20 rounded-full bg-fuchsia-500/15 flex items-center justify-center mx-auto mb-4">
                    <Accessibility className="w-10 h-10 text-fuchsia-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Accessibilité</h2>
                </div>
                <div className="lg:w-2/3">
                  <p className="text-white/70 mb-4">
                    Nos formations sont accessibles aux personnes en situation de handicap.
                  </p>
                  <p className="text-white/70 mb-6">
                    Un référent dédié est disponible pour étudier les besoins et proposer des adaptations personnalisées.
                  </p>
                  <Link to="/accessibilite" onClick={scrollToTop} className="btn-secondary text-sm inline-block">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financement Section */}
      <section className="py-16 section-plain">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Financement
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Nos formations sont accessibles via différents modes de financement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="text-center p-6 rounded-xl bg-violet-500/10">
              <div className="w-14 h-14 rounded-full bg-violet-500/15 flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-2">CPF</h3>
              <p className="text-sm text-white/70">Compte Personnel de Formation</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-fuchsia-500/10">
              <div className="w-14 h-14 rounded-full bg-violet-400/15 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-7 h-7 text-violet-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Personnel</h3>
              <p className="text-sm text-white/70">Financement individuel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prochaines sessions Section */}
      <section className="py-16 section-glow">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Prochaines sessions
            </h2>
            <p className="text-violet-100">
              Inscrivez-vous à l'une de nos prochaines sessions de formation
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {nextSessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/contact" onClick={scrollToTop} className="btn-primary inline-flex items-center gap-2 px-8 py-3">
              Demander des informations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 section-alt">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Prêt à développer vos compétences ?
            </h2>
            <p className="text-white/70 mb-8">
              Contactez-nous pour obtenir plus d'informations ou prendre rendez-vous
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" onClick={scrollToTop} className="btn-primary flex items-center justify-center gap-2">
                Demander des informations
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={openCalendly}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                Prendre rendez-vous
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;