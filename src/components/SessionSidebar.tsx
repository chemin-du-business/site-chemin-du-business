import { Calendar, Monitor, Users, CheckCircle, Clock } from 'lucide-react';
import type { Session } from '@/data/sessions';

interface SessionSidebarProps {
  session: Session;
}

const SessionSidebar = ({ session }: SessionSidebarProps) => {
  const getStatutBadge = () => {
    switch (session.statut) {
      case 'disponible':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-violet-500/15 text-violet-300">
            <CheckCircle className="w-3 h-3 mr-1" />
            Places dispo
          </span>
        );
      case 'complet':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/15 text-red-300">
            Complet
          </span>
        );
      case 'demande':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-500/15 text-orange-300">
            <Clock className="w-3 h-3 mr-1" />
            Sur demande
          </span>
        );
      default:
        return null;
    }
  };

  const getModaliteIcon = () => {
    switch (session.modalite) {
      case 'Distanciel':
        return <Monitor className="w-3.5 h-3.5" />;
      case 'Présentiel':
        return <Users className="w-3.5 h-3.5" />;
      case 'Hybride':
        return <Monitor className="w-3.5 h-3.5" />;
      default:
        return <Monitor className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-white/[0.04] rounded-lg p-3 border border-white/10">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Calendar className="w-4 h-4 text-orange-400 flex-shrink-0" />
          <span className="text-sm font-medium text-white/90 truncate">{session.date}</span>
        </div>
        {getStatutBadge()}
      </div>
      <div className="flex items-center gap-2 mt-2 text-xs text-white/55">
        {getModaliteIcon()}
        <span>{session.modalite}</span>
      </div>
    </div>
  );
};

export default SessionSidebar;
