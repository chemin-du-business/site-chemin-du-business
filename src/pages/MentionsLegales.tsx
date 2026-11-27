import { Building2, MapPin, FileText, Award, Mail, Phone, Globe, Server } from 'lucide-react';
import { legalInfo, contactInfo } from '@/data/sessions';

const MentionsLegales = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-cdb text-white py-16">
        <div className="section-container">
          <div className="max-w-3xl">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
              Mentions légales
            </h1>
            <p className="text-lg text-violet-100 leading-relaxed">
              Informations légales concernant le site et l'organisme de formation CHEMIN DU BUSINESS.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 section-plain">
        <div className="section-container">
          <div className="max-w-3xl mx-auto space-y-12">
            {/* Éditeur du site */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Éditeur du site</h2>
              </div>
              
              <div className="bg-white/[0.04] rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-white/55">Dénomination sociale</span>
                    <p className="font-medium text-white">{legalInfo.denomination}</p>
                  </div>
                  <div>
                    <span className="text-sm text-white/55">Nom commercial</span>
                    <p className="font-medium text-white">{legalInfo.nomCommercial}</p>
                  </div>
                  <div>
                    <span className="text-sm text-white/55">SIREN</span>
                    <p className="font-medium text-white">{legalInfo.siret}</p>
                  </div>
                  <div>
                    <span className="text-sm text-white/55">NDA</span>
                    <p className="font-medium text-white">{legalInfo.nda}</p>
                  </div>
                </div>
                <div>
                  <span className="text-sm text-white/55">Adresse</span>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <p className="font-medium text-white">{legalInfo.adresse}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <span className="text-sm text-white/55">Email</span>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-white" />
                      <a 
                        href={`mailto:${contactInfo.email}`}
                        className="font-medium text-white hover:text-orange-400 transition-colors"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-white/55">Téléphone</span>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-white" />
                      <a 
                        href={`tel:${contactInfo.telephone.replace(/\s/g, '')}`}
                        className="font-medium text-white hover:text-orange-400 transition-colors"
                      >
                        {contactInfo.telephone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Certification */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center">
                  <Award className="w-5 h-5 text-orange-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Certification</h2>
              </div>
              
              <div className="bg-emerald-500/10 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-6 h-6 text-emerald-400" />
                  <span className="font-semibold text-emerald-200">Certifié Qualiopi</span>
                </div>
                <p className="text-white/80 text-sm mb-4">
                  CHEMIN DU BUSINESS est un organisme de formation certifié Qualiopi,
                  garantissant le respect des critères qualité définis par la loi pour
                  les actions de formation.
                </p>
                <img
                  src="/images/qualiopi-certification.jpg"
                  alt="Certification Qualiopi - Processus certifié pour la catégorie Actions de formation - Délivrée par ICPF Certification Qualité"
                  className="w-full max-w-md rounded-lg border border-emerald-500/30 mb-4"
                />
                <a
                  href="/documents/certificat-qualiopi-chemin-du-business.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-emerald-200 font-medium hover:underline"
                >
                  <FileText className="w-4 h-4" />
                  Consulter le certificat Qualiopi (PDF)
                </a>
                <p className="text-xs text-emerald-300/70 mt-3">
                  Document contrôlé régulièrement. Dernière mise à jour : 28/08/2026.
                </p>
              </div>
            </div>

            {/* Hébergement */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
                  <Server className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Hébergement</h2>
              </div>
              
              <div className="bg-white/[0.04] rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <Globe className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-white mb-2">Hébergement statique</p>
                    <p className="text-white/70 text-sm mb-2">
                      Le site est hébergé sur une infrastructure cloud sécurisée 
                      assurant la disponibilité et la performance du service.
                    </p>
                    <p className="text-white/55 text-xs">
                      L'hébergement est conforme aux normes de sécurité en vigueur 
                      pour la protection des données personnelles.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Propriété intellectuelle */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Propriété intellectuelle</h2>
              </div>
              
              <div className="bg-white/[0.04] rounded-xl p-6">
                <p className="text-white/80 text-sm leading-relaxed">
                  L'ensemble des éléments constituant ce site (textes, graphismes, logiciels, 
                  photographies, images, vidéos, sons, plans, logos, marques, etc.) 
                  est la propriété exclusive de CHEMIN DU BUSINESS ou de ses partenaires. 
                  Ces éléments sont protégés par les lois relatives à la propriété intellectuelle.
                </p>
                <p className="text-white/80 text-sm leading-relaxed mt-4">
                  Toute reproduction, représentation, modification, publication, 
                  adaptation de tout ou partie des éléments du site, quel que soit 
                  le moyen ou le procédé utilisé, est interdite, sauf autorisation 
                  écrite préalable de CHEMIN DU BUSINESS.
                </p>
              </div>
            </div>

            {/* Données personnelles */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Données personnelles</h2>
              </div>
              
              <div className="bg-white/[0.04] rounded-xl p-6">
                <p className="text-white/80 text-sm leading-relaxed">
                  Les informations collectées via les formulaires de contact sont 
                  utilisées uniquement dans le cadre de la relation commerciale 
                  entre CHEMIN DU BUSINESS et les utilisateurs. Ces données ne 
                  sont ni vendues ni transmises à des tiers.
                </p>
                <p className="text-white/80 text-sm leading-relaxed mt-4">
                  Conformément à la loi « Informatique et Libertés » et au RGPD, 
                  vous disposez d'un droit d'accès, de rectification et de suppression 
                  des données vous concernant. Pour exercer ces droits, contactez-nous 
                  à l'adresse email : {contactInfo.email}
                </p>
              </div>
            </div>

            {/* Cookies */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Cookies</h2>
              </div>
              
              <div className="bg-white/[0.04] rounded-xl p-6">
                <p className="text-white/80 text-sm leading-relaxed">
                  Ce site utilise des cookies techniques nécessaires à son bon fonctionnement. 
                  Ces cookies ne collectent pas de données personnelles et sont utilisés 
                  uniquement pour améliorer l'expérience utilisateur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MentionsLegales;
