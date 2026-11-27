import { Phone, Mail } from 'lucide-react';
import { contactInfo } from '@/data/sessions';
import { horairesSupport } from '@/data/config';
import ScrollToTopLink from '@/components/ScrollToTopLink';
import Brand from '@/components/Brand';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/50 text-white">
      <div className="h-px bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent" aria-hidden="true" />
      {/* Main footer */}
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="lg:col-span-1">
            <ScrollToTopLink to="/">
              <Brand className="mb-4" />
            </ScrollToTopLink>
            <p className="text-gray-300 text-sm mb-4">
              Organisme de formation spécialisé dans les compétences digitales.
              Formations évaluées et professionnelles.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <ScrollToTopLink to="/" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Accueil
                </ScrollToTopLink>
              </li>
              <li>
                <ScrollToTopLink to="/formations" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Nos formations
                </ScrollToTopLink>
              </li>
              <li>
                <ScrollToTopLink to="/accessibilite" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Accessibilité
                </ScrollToTopLink>
              </li>
              <li>
                <ScrollToTopLink to="/a-propos" className="text-gray-300 hover:text-white transition-colors text-sm">
                  À propos
                </ScrollToTopLink>
              </li>
              <li>
                <ScrollToTopLink to="/indicateurs" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Indicateurs
                </ScrollToTopLink>
              </li>
              <li>
                <ScrollToTopLink to="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact
                </ScrollToTopLink>
              </li>
            </ul>
          </div>

          {/* Formations */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">Nos formations</h3>
            <ul className="space-y-2">
              <li>
                <ScrollToTopLink to="/formation-wordpress" className="text-gray-300 hover:text-white transition-colors text-sm">
                  WordPress (Tosa)
                </ScrollToTopLink>
              </li>
              <li>
                <ScrollToTopLink to="/formation-ia-python" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Python (Tosa)
                </ScrollToTopLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <div>
                  <a href={`tel:${contactInfo.telephone.replace(/\s/g, '')}`} className="text-gray-300 hover:text-white transition-colors text-sm block">
                    {contactInfo.telephone}
                  </a>
                  {horairesSupport.afficher && (
                    <span className="text-xs text-white/50">{horairesSupport.texte}</span>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="text-gray-300 hover:text-white transition-colors text-sm">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-white/50">
                Référent handicap :<br />
                <a href={`mailto:${contactInfo.emailHandicap}`} className="hover:text-white transition-colors">
                  {contactInfo.emailHandicap}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-xs text-center md:text-left">
              {currentYear} LE CONSULTANT IT (CHEMIN DU BUSINESS) - SIREN : 932 365 083 - NDA : 11770926377
            </p>
            <div className="flex items-center gap-4">
              <ScrollToTopLink to="/mentions-legales" className="text-white/50 hover:text-white transition-colors text-xs">
                Mentions légales
              </ScrollToTopLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
