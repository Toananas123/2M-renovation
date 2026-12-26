import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CommitmentsStrip } from './components/CommitmentsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    switch (route) {
      case '/peinture-renovation':
        applyPageSeo({
          title: 'Peinture, Rénovation, Sols et Murs | 2M RÉNOVATION',
          description: 'Tous travaux de peinture et de rénovation, revêtements de sols et muraux. Travail soigné, devis gratuit, intervention rapide : 06 27 06 16 56.',
          route,
          breadcrumbs: [{ name: 'Accueil', route: '/' }, { name: 'Peinture & rénovation', route: '/peinture-renovation' }],
        });
        break;
      case '/salle-de-bain-cuisine':
        applyPageSeo({
          title: 'Aménagement Salle de Bain & Cuisine | 2M RÉNOVATION',
          description: 'Aménagement de salle de bain et de cuisine, revêtements de sols et de murs, finitions soignées. Devis gratuit : 06 27 06 16 56.',
          route,
          breadcrumbs: [{ name: 'Accueil', route: '/' }, { name: 'Salle de bain & cuisine', route: '/salle-de-bain-cuisine' }],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Réalisations & Exemples d’Ambiance | 2M RÉNOVATION',
          description: 'Exemples d’ambiance peinture, rénovation, salle de bain et cuisine, à personnaliser avec les photos de chantiers de 2M RÉNOVATION.',
          route,
          breadcrumbs: [{ name: 'Accueil', route: '/' }, { name: 'Réalisations', route: '/realisations' }],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Zone d’Intervention | 2M RÉNOVATION',
          description: 'Zone d’intervention à confirmer. Appelez le 06 27 06 16 56 pour confirmer le déplacement sur votre commune et demander un devis gratuit.',
          route,
          breadcrumbs: [{ name: 'Accueil', route: '/' }, { name: 'Zone d’intervention', route: '/zone-intervention' }],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit | 2M RÉNOVATION',
          description: 'Demandez un devis gratuit à 2M RÉNOVATION : peinture, rénovation, sols et murs, salle de bain et cuisine. Téléphone et WhatsApp : 06 27 06 16 56.',
          route,
          breadcrumbs: [{ name: 'Accueil', route: '/' }, { name: 'Contact & Devis', route: '/contact-devis' }],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | 2M RÉNOVATION',
          description: 'Mentions légales de 2M RÉNOVATION. Informations légales à compléter avant la mise en ligne définitive. Contact : 06 27 06 16 56.',
          route,
          breadcrumbs: [{ name: 'Accueil', route: '/' }, { name: 'Mentions légales', route: '/mentions-legales' }],
        });
        break;
      default:
        applyPageSeo({
          title: '2M RÉNOVATION | Peinture et rénovation en toute confiance',
          description: '2M RÉNOVATION : tous travaux de peinture et de rénovation, revêtements de sols et muraux, aménagement de salle de bain et cuisine. Travail soigné, devis gratuit, intervention rapide : 06 27 06 16 56.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    switch (route) {
      case '/peinture-renovation':
        return <ServicesPage mode="renovation" onNavigate={navigate} />;
      case '/salle-de-bain-cuisine':
        return <ServicesPage mode="pieces" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CommitmentsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
