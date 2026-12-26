import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  overlay?: boolean;
}

const NAV_ITEMS = [
  { label: 'Accueil', route: '/' },
  { label: 'Peinture & rénovation', route: '/peinture-renovation' },
  { label: 'Salle de bain & cuisine', route: '/salle-de-bain-cuisine' },
  { label: 'Réalisations', route: '/realisations' },
  { label: 'Zone d’intervention', route: '/zone-intervention' },
];

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="inline-flex items-center justify-center bg-red-600 text-white font-display font-black rounded-sm shrink-0 h-12 w-12 text-lg tracking-tight">
        2M
      </span>
      <span className="flex flex-col leading-tight text-left">
        <span className="font-display font-extrabold text-base sm:text-lg text-white tracking-tight whitespace-nowrap">
          2M RÉNOVATION
        </span>
        {!compact && (
          <span className="text-[11px] font-medium text-neutral-300 whitespace-nowrap">
            En toute confiance
          </span>
        )}
      </span>
    </span>
  );
}

export function Header({ currentRoute, onNavigate, overlay = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const transparentMode = overlay && !scrolled && !mobileOpen;

  return (
    <header
      className={`z-40 w-full transition-colors duration-200 ${overlay ? 'fixed top-0 left-0 right-0' : 'sticky top-0'} ${
        transparentMode
          ? 'bg-transparent text-white border-b border-white/15'
          : 'bg-neutral-950/95 backdrop-blur-sm text-white border-b border-red-700/80 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => { e.preventDefault(); handleNav('/'); }}
          aria-label={SITE_INFO.brandName}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded"
        >
          <BrandMark />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => { e.preventDefault(); handleNav(item.route); }}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded ${active ? 'text-white' : 'text-neutral-200 hover:text-white'}`}
              >
                {item.label}
                {active && <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-red-500" />}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_INFO.phoneHref}
            className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-white hover:text-red-300 transition-colors tabular-nums whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-red-500" />
            {SITE_INFO.phoneDisplay}
          </a>
          <a
            href="/contact-devis"
            onClick={(e) => { e.preventDefault(); handleNav('/contact-devis'); }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Devis gratuit
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-neutral-950 border-t border-neutral-800 px-4 pt-3 pb-6 animate-reveal max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col divide-y divide-neutral-800" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => { e.preventDefault(); handleNav(item.route); }}
                className={`py-3.5 text-base font-medium flex items-center justify-between ${currentRoute === item.route ? 'text-red-400' : 'text-neutral-100'}`}
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 opacity-60" />
              </a>
            ))}
            <a
              href="/contact-devis"
              onClick={(e) => { e.preventDefault(); handleNav('/contact-devis'); }}
              className="py-3.5 text-base font-medium text-red-400 flex items-center justify-between"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5">
            <a href={SITE_INFO.phoneHref} className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-sm text-base tabular-nums">
              <Phone className="w-4 h-4" />
              Appeler {SITE_INFO.phoneDisplay}
            </a>
            <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white hover:bg-neutral-100 text-neutral-950 font-medium rounded-sm text-base">
              <MessageCircle className="w-4 h-4 text-red-600" />
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
