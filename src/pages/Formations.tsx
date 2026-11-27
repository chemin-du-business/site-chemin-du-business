import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Award, Clock, FileText, Users } from 'lucide-react';
import { calendlyLink } from '@/data/config';

const Formations = () => {
  // Fonction pour scroll en haut de page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const existingLink = document.querySelector('link[href="https://assets.calendly.com/assets/external/widget.css"]');
    if (!existingLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(link);
    }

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

  const formations = [
    {
      id: 'wordpress',
      titre: 'Créer et gérer des sites web avec WordPress',
      certification: 'Tosa',
      rs: 'Tosa WordPress',
      niveau: 'Niveau 1',
      duree: '4 heures',
      dureeText: '1 jour',
      objectif: 'Créer un site web professionnel et le gérer en autonomie',
      public: 'Débutants, entrepreneurs, freelances, salariés en reconversion, demandeurs d\'emploi',
      icone: '🌐',
      couleur: 'blue'
    },
    {
      id: 'ia-python',
      titre: 'Programmer et automatiser des tâches avec Python',
      certification: 'Tosa',
      rs: 'Tosa Python',
      niveau: 'Niveau 1',
      duree: '4 heures',
      dureeText: '1 jour',
      objectif: 'Découvrir Python et automatiser des tâches simples',
      public: 'Débutants, entrepreneurs, freelances, salariés, demandeurs d\'emploi',
      icone: '🤖',
      couleur: 'teal'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="hero-cdb text-white py-16">
        <div className="section-container">
          <div className="max-w-3xl">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
              Nos formations
            </h1>
            <p className="text-lg text-violet-100 leading-relaxed">
              Découvrez nos formations professionnelles orientées pratique, conçues pour développer des compétences concrètes et applicables rapidement.
            </p>
          </div>
        </div>
      </section>

      {/* Formations List */}
      <section className="py-16 section-plain">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {formations.map((formation) => (
              <div key={formation.id} className="card-formation flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    formation.couleur === 'blue' ? 'bg-violet-500/15' : 'bg-violet-400/15'
                  }`}>
                    <span className="text-3xl">{formation.icone}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white mb-1">
                      {formation.titre}
                    </h2>
                    <span className="badge-certification">
                      Évaluation {formation.certification}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <span className="font-medium text-white/80">Durée :</span>
                      <span className="text-white/70 ml-1">{formation.duree} ({formation.dureeText})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Award className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <span className="font-medium text-white/80">Évaluation :</span>
                      <span className="text-white/70 ml-1">{formation.rs} – {formation.niveau}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <span className="font-medium text-white/80">Objectif :</span>
                      <span className="text-white/70 ml-1">{formation.objectif}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Users className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <span className="font-medium text-white/80">Public :</span>
                      <span className="text-white/70 ml-1">{formation.public}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                  <Link
                    to={`/formation-${formation.id}`}
                    onClick={scrollToTop}
                    className="btn-secondary text-sm text-center py-2 flex-1"
                  >
                    Voir la formation
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 section-alt">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-orange-500/15 flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-8 h-8 text-orange-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Vous ne savez pas quelle formation choisir ?
            </h2>
            <p className="text-white/70 mb-8">
              Nos conseillers sont à votre écoute pour vous aider à identifier la formation la plus adaptée à vos besoins et à votre projet professionnel.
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

export default Formations;