import { useState } from 'react';
import { Home as HomeIcon, ChevronRight, ArrowRight, Phone, ZoomIn } from 'lucide-react';
import { PROJECTS, GALLERY_PHOTOS, SITE_INFO, ProjectItem, GalleryPhoto } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';

interface ProjectsPageProps {
  onNavigate: (route: string) => void;
}

const FILTERS: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'Toutes les ambiances' },
  { id: 'peinture', label: 'Peinture' },
  { id: 'renovation', label: 'Rénovation' },
  { id: 'salle-de-bain', label: 'Salle de bain' },
  { id: 'cuisine', label: 'Cuisine' },
];

const GALLERY_FILTERS: { id: 'all' | GalleryPhoto['category']; label: string }[] = [
  { id: 'all', label: 'Toutes les photos' },
  { id: 'peinture', label: 'Peinture & murs' },
  { id: 'renovation', label: 'Rénovation & sols' },
  { id: 'salle-de-bain', label: 'Salle de bain' },
  { id: 'cuisine', label: 'Cuisine' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');
  const [galleryFilter, setGalleryFilter] = useState<'all' | GalleryPhoto['category']>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const filteredGallery = galleryFilter === 'all' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((g) => g.category === galleryFilter);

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
            <span className="text-red-400 font-semibold">Réalisations &amp; ambiances</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Exemples d’ambiance pour votre intérieur
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Peinture, rénovation, salle de bain et cuisine : voici des exemples d’ambiance,
            à personnaliser avec les vraies photos de chantiers de 2M RÉNOVATION.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md border transition-colors whitespace-nowrap shrink-0 ${filter === f.id ? 'bg-red-600 text-white border-red-600 shadow-sm' : 'bg-white text-neutral-700 border-neutral-300 hover:border-red-400 hover:text-neutral-900'}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((project) => (
              <article key={project.id} className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    <SafeImage src={project.image} alt={project.imageAlt} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-neutral-500 mb-2">
                      <span className="text-red-700 font-bold">{project.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      {project.locationLabel}
                    </p>
                    <h2 className="font-display font-bold text-lg text-neutral-900 mb-2">{project.title}</h2>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">{project.summary}</p>
                    <p className="text-xs font-semibold text-neutral-800 bg-neutral-50 border border-neutral-200 rounded px-3 py-2">{project.note}</p>
                  </div>
                </div>
                <div className="px-5 py-3.5 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-600">{project.details[0]}</span>
                  <button type="button" onClick={() => onNavigate('/contact-devis')} className="font-bold text-red-700 hover:text-red-800 inline-flex items-center gap-1">
                    Devis similaire
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-neutral-900">Galerie d’ambiance</h2>
              <p className="text-sm text-neutral-600 mt-1">
                Exemples d’ambiance à remplacer par vos photos de chantiers. Cliquez pour agrandir.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => { setGalleryFilter(f.id); setLightboxIndex(null); }}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded border transition-colors whitespace-nowrap shrink-0 ${galleryFilter === f.id ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredGallery.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-100 border border-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <SafeImage src={photo.src} alt={photo.alt} className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-[11px] font-medium text-red-300 leading-tight">{photo.categoryLabel}</p>
                  <p className="text-sm font-bold text-white leading-snug">{photo.label}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-red-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-1.5">Un projet similaire chez vous ?</h2>
            <p className="text-red-100 text-sm sm:text-base">Devis gratuit et sans engagement, travail soigné, intervention rapide.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href={SITE_INFO.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-neutral-950 hover:bg-neutral-900 text-white font-bold text-sm rounded tabular-nums">
              <Phone className="w-4 h-4 text-red-500" />
              {SITE_INFO.phoneDisplay}
            </a>
            <button type="button" onClick={() => onNavigate('/contact-devis')} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded">
              Devis gratuit
              <ArrowRight className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>
      </section>

      <LightboxModal photos={filteredGallery} activeIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} onChangeIndex={setLightboxIndex} />
    </div>
  );
}
