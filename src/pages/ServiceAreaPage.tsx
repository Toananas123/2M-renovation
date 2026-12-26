import { Home as HomeIcon, ChevronRight, ArrowRight, Phone } from 'lucide-react';
import { SITE_INFO, ALL_SERVICES } from '../data/siteData';
import { ZoneCard } from '../components/ZoneCard';

interface ServiceAreaPageProps {
  onNavigate: (route: string) => void;
}

export function ServiceAreaPage({ onNavigate }: ServiceAreaPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:text-white inline-flex items-center gap-1">
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-red-400 font-semibold">Zone d’intervention</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Zone d’intervention
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            {SITE_INFO.zoneNote} : la zone précise sera affichée ici très bientôt.
            En attendant, appelez le {SITE_INFO.phoneDisplay} pour confirmer le déplacement
            sur votre commune et demander votre devis gratuit.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ZoneCard onNavigate={onNavigate} />
        </div>
      </section>

      <section className="py-14 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-bold text-red-700 mb-1.5">Nos prestations</p>
            <h2 className="font-display font-extrabold text-3xl text-neutral-900">
              Peinture, rénovation, salle de bain &amp; cuisine
            </h2>
            <p className="text-sm text-neutral-600 mt-2">
              Quelle que soit votre commune, décrivez votre projet : vous saurez tout de suite
              si le déplacement est possible.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-neutral-200">
            {ALL_SERVICES.map((s) => (
              <div key={s.id} className="p-5 border-r border-b border-neutral-200">
                <p className="text-xs font-bold text-red-700 tabular-nums mb-1">{s.index}</p>
                <h3 className="font-display font-bold text-base text-neutral-900">{s.title}</h3>
                <p className="text-sm text-neutral-600 mt-1">{s.tagline}</p>
              </div>
            ))}
            <div className="p-5 border-r border-b border-neutral-200 bg-neutral-950 text-white flex flex-col justify-between gap-4">
              <p className="font-display font-bold text-base">Un projet en tête ?</p>
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center gap-2 font-bold text-red-400 hover:text-red-300 tabular-nums">
                <Phone className="w-4 h-4" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-8 bg-neutral-950 text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl mb-1.5">Votre commune n’est pas encore indiquée ?</h3>
              <p className="text-sm text-neutral-300">
                Appelez-nous au <span className="tabular-nums font-semibold text-white">{SITE_INFO.phoneDisplay}</span> pour
                confirmer la disponibilité et le déplacement sur votre secteur.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded tabular-nums">
                <Phone className="w-4 h-4" />
                {SITE_INFO.phoneDisplay}
              </a>
              <button type="button" onClick={() => onNavigate('/contact-devis')} className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded">
                Demander un devis
                <ArrowRight className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
