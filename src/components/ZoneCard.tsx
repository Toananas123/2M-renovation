import { MapPin, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface ZoneCardProps {
  onNavigate: (route: string) => void;
}

export function ZoneCard({ onNavigate }: ZoneCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-neutral-950 rounded-lg border border-neutral-800 p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative">
        <div aria-hidden="true" className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-red-600/20 blur-2xl" />
        <div className="relative">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 mb-3">
            <MapPin className="w-4 h-4" />
            {SITE_INFO.zoneNote}
          </p>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight mb-3">
            Vous avez un projet de peinture ou de rénovation ?
          </h3>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
            La zone d’intervention précise sera ajoutée ici très bientôt. En attendant, un simple appel
            suffit pour confirmer le déplacement sur votre commune et demander votre devis gratuit.
          </p>
        </div>
        <div className="relative mt-8 flex flex-col sm:flex-row gap-3">
          <a href={SITE_INFO.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors tabular-nums">
            <Phone className="w-4 h-4" />
            {SITE_INFO.phoneDisplay}
          </a>
          <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors">
            <MessageCircle className="w-4 h-4 text-red-600" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-extrabold text-xl text-neutral-900 mb-4">
            Pour préparer votre devis
          </h3>
          <ol className="space-y-3 text-sm text-neutral-600 leading-relaxed">
            <li><strong className="text-neutral-900">1.</strong> Décrivez les pièces et les travaux souhaités.</li>
            <li><strong className="text-neutral-900">2.</strong> Envoyez quelques photos si possible.</li>
            <li><strong className="text-neutral-900">3.</strong> Recevez votre devis gratuit, sans engagement.</li>
          </ol>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/contact-devis')}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-neutral-900 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors"
        >
          Demander un devis gratuit
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
