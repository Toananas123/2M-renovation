import { Phone, Check, ArrowRight, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { RENOVATION_SERVICES, PIECES_SERVICES, SITE_INFO, IMAGES } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion, FaqEntry } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface ServicesPageProps {
  mode: 'renovation' | 'pieces';
  onNavigate: (route: string) => void;
}

const RENOVATION_FAQS: FaqEntry[] = [
  { question: 'Quels travaux de peinture réalisez-vous ?', answer: 'Tous travaux de peinture intérieure : préparation des supports, peinture des murs et plafonds, finitions soignées, pièce par pièce ou logement entier.' },
  { question: 'Faites-vous aussi les revêtements de sols et muraux ?', answer: 'Oui, la pose de revêtements de sols et de revêtements muraux fait partie des prestations de 2M RÉNOVATION, coordonnée avec la peinture pour un résultat harmonieux.' },
  { question: 'Le devis est-il gratuit ?', answer: 'Oui, le devis est gratuit et sans engagement. Appelez le 06 27 06 16 56 ou envoyez votre demande avec le formulaire de devis ci-dessous.' },
];

const PIECES_FAQS: FaqEntry[] = [
  { question: 'Que comprend l’aménagement d’une salle de bain ?', answer: 'Les revêtements de sols et de murs, la peinture et les finitions, pour une salle de bain pratique et agréable au quotidien.' },
  { question: 'Et pour une cuisine ?', answer: 'Revêtements de sols et muraux, peinture et finitions, dans le cadre de l’aménagement ou de la rénovation de votre cuisine.' },
  { question: 'Comment demander un devis ?', answer: 'Appelez le 06 27 06 16 56 ou utilisez le formulaire ci-dessous : cliquez sur « Envoyer le devis », votre demande part directement par e-mail, devis gratuit et sans engagement.' },
];

export function ServicesPage({ mode, onNavigate }: ServicesPageProps) {
  const isRenovation = mode === 'renovation';
  const services = isRenovation ? RENOVATION_SERVICES : PIECES_SERVICES;
  const faqs = isRenovation ? RENOVATION_FAQS : PIECES_FAQS;
  const heroImage = isRenovation ? IMAGES.peinture : IMAGES.salleDeBain;
  const heroTitle = isRenovation ? 'Peinture, rénovation, sols et murs' : 'Aménagement de salle de bain et cuisine';
  const heroSubtitle = isRenovation
    ? 'Tous travaux de peinture et de rénovation, revêtements de sols et muraux. Travail soigné, devis gratuit, intervention rapide.'
    : 'Aménagement de salle de bain et de cuisine, revêtements de sols et de murs coordonnés, finitions soignées. Devis gratuit.';

  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
              <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:text-white inline-flex items-center gap-1">
                <HomeIcon className="w-3.5 h-3.5" />
                Accueil
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-red-400 font-semibold">{isRenovation ? 'Peinture & rénovation' : 'Salle de bain & cuisine'}</span>
            </nav>
            <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">{heroTitle}</h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">{heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#devis-page" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors">
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors tabular-nums">
                <Phone className="w-4 h-4 text-red-600" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-800">
              <SafeImage src={heroImage} alt={heroTitle} loading="eager" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-neutral-100 border-b border-neutral-200 sticky top-20 sm:top-24 z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-6 overflow-x-auto py-3">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="text-xs font-bold text-neutral-700 hover:text-red-700 whitespace-nowrap shrink-0 transition-colors">
              {s.index}. {s.shortTitle}
            </a>
          ))}
        </div>
      </div>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article key={service.id} id={service.id} className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-neutral-200 last:border-b-0 last:pb-0">
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
                    <SafeImage src={service.image} alt={service.imageAlt} className="w-full h-full object-cover object-center" />
                  </div>
                </div>
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-sm font-bold text-red-700 mb-2 tabular-nums">
                    Prestation {service.index} · {isRenovation ? 'Peinture & rénovation' : 'Salle de bain & cuisine'}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-neutral-900 mb-3">{service.title}</h2>
                  <p className="text-base text-neutral-700 leading-relaxed mb-5">{service.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                        <Check className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-neutral-50 border border-neutral-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-neutral-600">
                      <p><strong className="text-neutral-900">Idéal pour :</strong> {service.idealFor}</p>
                      <p className="mt-1"><strong className="text-neutral-900">Bon à savoir :</strong> {service.estimatedDelay}</p>
                    </div>
                    <a href="#devis-page" className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold rounded whitespace-nowrap shrink-0 transition-colors">
                      Devis gratuit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-12 bg-neutral-100 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
              {isRenovation ? 'Découvrez aussi la salle de bain & la cuisine' : 'Découvrez aussi la peinture & la rénovation'}
            </h2>
            <p className="text-sm text-neutral-600 mb-4">
              {SITE_INFO.brandName} vous accompagne avec un interlocuteur unique, en toute confiance. {SITE_INFO.zoneNote} : appelez pour confirmer votre commune.
            </p>
            <button type="button" onClick={() => onNavigate(isRenovation ? '/salle-de-bain-cuisine' : '/peinture-renovation')} className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-red-700 text-white text-sm font-bold rounded transition-colors">
              <span>{isRenovation ? 'Salle de bain & cuisine' : 'Peinture & rénovation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5">
            <a href={SITE_INFO.phoneHref} className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded transition-colors tabular-nums">
              <Phone className="w-4 h-4" />
              Appeler {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-3xl text-neutral-900 mb-8">
            Questions fréquentes sur {isRenovation ? 'la peinture et la rénovation' : 'la salle de bain et la cuisine'}
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section id="devis-page" className="py-16 bg-red-700 text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl mb-3">
              Obtenez un devis gratuit {isRenovation ? 'peinture & rénovation' : 'salle de bain & cuisine'}
            </h2>
            <p className="text-red-100 text-base">
              Appelez le{' '}
              <a href={SITE_INFO.phoneHref} className="font-bold underline tabular-nums">{SITE_INFO.phoneDisplay}</a>{' '}
              ou envoyez votre demande ci-dessous.
            </p>
          </div>
          <div className="text-neutral-900">
            <QuoteForm
              defaultService={services[0].title}
              title={`Devis ${isRenovation ? 'peinture & rénovation' : 'salle de bain & cuisine'}`}
              subtitle="Devis gratuit, travail soigné, intervention rapide."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
