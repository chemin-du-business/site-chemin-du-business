import CountUp from '@/components/CountUp';
import { Star, Users, Award, Calendar, CheckCircle, FileText, TrendingUp, Shield } from 'lucide-react';
import { indicateurs } from '@/data/sessions';

const Indicateurs = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-cdb text-white py-16">
        <div className="section-container">
          <div className="max-w-3xl">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
              Indicateurs de résultats
            </h1>
            <p className="text-lg text-violet-100 leading-relaxed">
              Découvrez les résultats de nos formations, basés sur les retours et résultats de nos apprenants.
            </p>
          </div>
        </div>
      </section>

      {/* Main Indicateurs */}
      <section className="py-16 section-plain">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Satisfaction */}
            <div className="bg-gradient-to-br from-violet-600 to-violet-900 rounded-2xl p-8 text-center text-white">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Star className="w-10 h-10 text-orange-400" />
              </div>
              <div className="text-5xl font-bold mb-2"><CountUp value={indicateurs.satisfaction} /></div>
              <div className="text-2xl text-violet-200 mb-4">/ 10</div>
              <h2 className="text-xl font-semibold mb-2">Taux de satisfaction</h2>
              <p className="text-violet-100 text-sm">
                Basé sur les évaluations des apprenants à l'issue de nos formations (88 avis)
              </p>
            </div>

            {/* Niveau 1 garanti */}
            <div className="bg-gradient-to-br from-orange-500 to-rose-700 rounded-2xl p-8 text-center text-white">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <div className="text-5xl font-bold mb-2"><CountUp value={indicateurs.niveau1Garanti} />%</div>
              <div className="text-2xl text-amber-100 mb-4">Niveau 1 validé</div>
              <h2 className="text-xl font-semibold mb-2">Niveau 1 Tosa garanti</h2>
              <p className="text-amber-100 text-sm">
                De nos apprenants évalués valident au minimum le socle garanti de notre accompagnement
              </p>
            </div>

            {/* Dépassement Niveau 1 */}
            <div className="bg-gradient-to-br from-fuchsia-600 to-purple-900 rounded-2xl p-8 text-center text-white">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <div className="text-5xl font-bold mb-2"><CountUp value={indicateurs.depassementNiveau1} />%</div>
              <div className="text-2xl text-fuchsia-100 mb-4">de dépassement</div>
              <h2 className="text-xl font-semibold mb-2">Taux de dépassement du Niveau 1</h2>
              <p className="text-fuchsia-100 text-sm">
                Part de nos apprenants qui vont au-delà du Niveau 1 Tosa garanti
              </p>
            </div>
          </div>

          <div className="text-center mt-6">
            <span className="text-sm text-white/55">
              Taux de recommandation : <span className="font-semibold text-white">{indicateurs.recommandation}%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Détails */}
      <section className="py-16 section-alt">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
              Méthodologie de calcul
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-cdb rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Taux de satisfaction</h3>
                </div>
                <p className="text-white/70 text-sm mb-4">
                  Calculé sur la base des questionnaires d'évaluation remplis par les apprenants à l'issue de chaque formation. WordPress : 9,1/10. Python : 9,3/10. Moyenne globale : 9,1/10, sur la base de 88 avis. Questionnaires anonymes.
                </p>
                <div className="flex items-center gap-2 text-sm text-white/55">
                  <FileText className="w-4 h-4" />
                  <span>Questionnaires anonymes</span>
                </div>
              </div>

              <div className="card-cdb rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-orange-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Niveau 1 Tosa garanti</h3>
                </div>
                <p className="text-white/70 text-sm mb-4">
                  100% de nos apprenants évalués valident au minimum le Niveau 1 Tosa, socle garanti de notre accompagnement. Ce niveau est atteint par la totalité des apprenants évalués à l'issue de la formation.
                </p>
                <div className="flex items-center gap-2 text-sm text-white/55">
                  <CheckCircle className="w-4 h-4" />
                  <span>Évaluations Tosa officielles</span>
                </div>
              </div>

              <div className="card-cdb rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-violet-400/15 flex items-center justify-center">
                    <Award className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Taux de dépassement du Niveau 1</h3>
                </div>
                <p className="text-white/70 text-sm mb-4">
                  Parmi les apprenants ayant validé le Niveau 1, 23,5% (WordPress) vont au-delà et atteignent un niveau supérieur (Basique, Opérationnel ou Avancé).
                </p>
                <div className="flex items-center gap-2 text-sm text-white/55">
                  <CheckCircle className="w-4 h-4" />
                  <span>Évaluations Tosa officielles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement qualité */}
      <section className="py-16 section-plain">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-orange-500/15 flex items-center justify-center mx-auto mb-6">
              <Award className="w-8 h-8 text-orange-400" />
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Notre engagement qualité
            </h2>
            <p className="text-white/70 leading-relaxed mb-8">
              CHEMIN DU BUSINESS s'engage à maintenir un haut niveau de qualité dans toutes nos formations.
              Nos indicateurs sont régulièrement mis à jour pour refléter fidèlement la satisfaction et
              la réussite de nos apprenants.
            </p>
            <img
              src="/images/qualiopi-certification.jpg"
              alt="Certification Qualiopi - Processus certifié pour la catégorie Actions de formation - Délivrée par ICPF Certification Qualité"
              className="w-full max-w-lg mx-auto rounded-lg mb-4"
            />
            <p className="text-white/55 text-xs max-w-xl mx-auto">
              Certification qualité délivrée par ICPF Certification Qualité au titre de la catégorie d'action « Actions de formation ».
            </p>
          </div>
        </div>
      </section>

      {/* Dernière mise à jour */}
      <section className="py-12 section-alt">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            <div className="card-cdb rounded-xl p-6 shadow-sm border text-center">
              <Calendar className="w-8 h-8 text-white/50 mx-auto mb-3" />
              <p className="text-white/55 text-sm mb-1">Dernière mise à jour des indicateurs</p>
              <p className="text-white font-semibold">{indicateurs.derniereMiseAJour}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Indicateurs;
