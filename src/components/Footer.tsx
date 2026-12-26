import { Phone, MessageCircle, MapPin, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { BrandMark } from './Header';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t-4 border-red-600 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <a href="/" onClick={(e) => linkClick(e, '/')} aria-label={SITE_INFO.brandName} className="inline-block mb-4">
              <BrandMark />
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 mb-5">
              {SITE_INFO.tagline} Travail soigné, devis gratuit, intervention rapide — en toute confiance.
            </p>
            <div className="space-y-2.5 text-sm">
              <a href={SITE_INFO.phoneHref} className="flex items-center gap-2.5 text-white font-bold text-base hover:text-red-400 transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors">
                <MessageCircle className="w-4 h-4 text-red-500 shrink-0" />
                WhatsApp : {SITE_INFO.phoneDisplay}
              </a>
              <p className="flex items-start gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{SITE_INFO.zoneNote} — appelez pour confirmer votre commune.</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">Peinture &amp; rénovation</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/peinture-renovation" onClick={(e) => linkClick(e, '/peinture-renovation')} className="hover:text-white transition-colors">Tous travaux de peinture</a></li>
              <li><a href="/peinture-renovation" onClick={(e) => linkClick(e, '/peinture-renovation')} className="hover:text-white transition-colors">Tous travaux de rénovation</a></li>
              <li><a href="/peinture-renovation" onClick={(e) => linkClick(e, '/peinture-renovation')} className="hover:text-white transition-colors">Revêtements de sols</a></li>
              <li><a href="/peinture-renovation" onClick={(e) => linkClick(e, '/peinture-renovation')} className="hover:text-white transition-colors">Revêtements muraux</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">Salle de bain &amp; cuisine</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/salle-de-bain-cuisine" onClick={(e) => linkClick(e, '/salle-de-bain-cuisine')} className="hover:text-white transition-colors">Aménagement de salle de bain</a></li>
              <li><a href="/salle-de-bain-cuisine" onClick={(e) => linkClick(e, '/salle-de-bain-cuisine')} className="hover:text-white transition-colors">Aménagement de cuisine</a></li>
              <li><a href="/salle-de-bain-cuisine" onClick={(e) => linkClick(e, '/salle-de-bain-cuisine')} className="hover:text-white transition-colors">Sols et murs des pièces de vie</a></li>
              <li className="pt-2 border-t border-neutral-800"><a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">Exemples d’ambiance</a></li>
              <li><a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">Zone d’intervention</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">Devis gratuit &amp; contact</h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Un projet de peinture ou de rénovation ? Échangez directement avec Mohamed, devis gratuit et sans engagement.
            </p>
            <div className="space-y-2.5">
              <a href="/contact-devis" onClick={(e) => linkClick(e, '/contact-devis')} className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded transition-colors">
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={SITE_INFO.phoneHref} className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-red-400" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li><a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">Mentions légales &amp; confidentialité</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} {SITE_INFO.brandName} — {SITE_INFO.slogan}.</p>
          <p className="tabular-nums">{SITE_INFO.phoneDisplay} · Devis gratuit</p>
        </div>
      </div>
    </footer>
  );
}
