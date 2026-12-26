import { useState } from 'react';
import { Phone, ArrowRight, ShieldCheck, ZoomIn, MessageCircle } from 'lucide-react';
import {
  SITE_INFO, IMAGES, RENOVATION_SERVICES, PIECES_SERVICES,
  PROJECTS, GALLERY_PHOTOS, COMMITMENTS, PROCESS_STEPS, HOME_FAQS,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { ZoneCard } from '../components/ZoneCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToDevis = () => {
    document.getElementById('devis-rapide')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-neutral-950 text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage src={IMAGES.hero} alt="Intérieur rénové lumineux" loading="eager" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/62 to-black/28" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/45" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400 tracking-wide mb-4">
              Peinture · Rénovation · Salle de bain &amp; cuisine
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              2M RÉNOVATION, vos travaux en toute confiance.
            </h1>
            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-9">
              Tous travaux de peinture et de rénovation, revêtements de sols et muraux,
              aménagement de salle de bain et cuisine. Travail soigné, devis gratuit, intervention rapide.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button type="button" onClick={scrollToDevis} className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0">
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0">
                <Phone className="w-5 h-5 text-red-600" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DEUX PÔLES */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight leading-tight">
              Peinture, rénovation et aménagement intérieur
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Un seul interlocuteur pour transformer votre intérieur, de la peinture aux revêtements,
              jusqu’à l’aménagement de votre salle de bain et de votre cuisine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage src={IMAGES.peinture} alt="Travaux de peinture intérieure" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">Peinture &amp; rénovation</h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Peinture, rénovation complète ou partielle, revêtements de sols et muraux :
                tout pour redonner vie à vos pièces.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {RENOVATION_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">{s.title}</li>
                ))}
              </ul>
              <button type="button" onClick={() => onNavigate('/peinture-renovation')} className="self-start inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors">
                <span>Découvrir peinture &amp; rénovation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage src={IMAGES.salleDeBain} alt="Salle de bain moderne aménagée" className="w-full h-full object-cover object-top" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">Salle de bain &amp; cuisine</h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Aménagement de salle de bain et de cuisine, avec des revêtements de sols et de murs
                coordonnés et des finitions soignées.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {PIECES_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">{s.title}</li>
                ))}
              </ul>
              <button type="button" onClick={() => onNavigate('/salle-de-bain-cuisine')} className="self-start inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-red-700 text-white font-medium text-sm rounded-sm transition-colors">
                <span>Voir salle de bain &amp; cuisine</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* BANDEAU APPEL */}
      <section className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Devis gratuit et échange direct avec Mohamed
            </h2>
            <p className="text-red-100 text-sm sm:text-base">
              Travail soigné · Intervention rapide · {SITE_INFO.zoneNote.toLowerCase()}
            </p>
          </div>
          <a href={SITE_INFO.phoneHref} className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0">
            <Phone className="w-5 h-5 text-red-600" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* RÉALISATIONS / AMBIANCES */}
      <section id="nos-realisations" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-red-700 mb-2">Exemples d’ambiance</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Des idées pour votre intérieur
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                Exemples d’ambiance / réalisations à personnaliser avec vos photos de chantiers.
              </p>
            </div>
            <button type="button" onClick={() => onNavigate('/realisations')} className="inline-flex items-center gap-2 text-sm font-medium text-red-700 hover:text-red-800 whitespace-nowrap shrink-0">
              <span>Voir la galerie</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group bg-white border border-neutral-200 rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                  <SafeImage src={project.image} alt={project.imageAlt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-neutral-500 mb-1.5">
                    <span className="text-red-700 font-semibold">{project.categoryLabel}</span>
                    <span aria-hidden="true"> · </span>
                    {project.locationLabel}
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-900 leading-snug mb-2">{project.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-neutral-200 pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-neutral-900">Galerie d’ambiance</h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Cliquez sur une photo pour l’agrandir. Ces visuels seront remplacés par les vraies photos de chantiers.
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-500 tabular-nums whitespace-nowrap">{GALLERY_PHOTOS.length} photos</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <SafeImage src={photo.src} alt={photo.alt} className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="text-[10px] font-medium text-red-300 leading-tight">{photo.categoryLabel}</p>
                    <p className="text-xs font-bold text-white leading-snug">{photo.label}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DÉROULEMENT & ENGAGEMENTS */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">Comment se déroule votre projet</h2>
            <ol className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-red-500 tabular-nums shrink-0 w-8">{step.number}</span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">Nos engagements</h2>
              <p className="text-xs text-neutral-400 font-medium">En toute confiance</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between">
                  <div>
                    <ShieldCheck className="w-5 h-5 text-red-500 mb-3" />
                    <h3 className="font-display font-bold text-base text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ZONE */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">Zone d’intervention</h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              {SITE_INFO.zoneNote} : appelez le {SITE_INFO.phoneDisplay} pour confirmer le déplacement sur votre commune.
            </p>
          </div>
          <ZoneCard onNavigate={onNavigate} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-8">Questions fréquentes</h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* CONTACT */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-red-700 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet de peinture ou de rénovation ?
            </h2>
            <p className="text-base text-red-100 leading-relaxed mb-8">
              Contactez directement Mohamed pour un devis gratuit : peinture, rénovation,
              revêtements de sols et muraux, salle de bain et cuisine.
            </p>
            <div className="space-y-3 border-t border-red-500/60 pt-6">
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-red-100 transition-colors tabular-nums">
                <Phone className="w-7 h-7 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-red-100">Travail soigné · Devis gratuit · Intervention rapide</p>
              <p className="text-sm">
                <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white underline hover:text-red-100">
                  <MessageCircle className="w-4 h-4" />
                  Écrire sur WhatsApp
                </a>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm title="Recevoir mon devis gratuit" subtitle="Réponse directe de Mohamed, sans engagement." />
          </div>
        </div>
      </section>

      <LightboxModal photos={GALLERY_PHOTOS} activeIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} onChangeIndex={setLightboxIndex} />
    </div>
  );
}
