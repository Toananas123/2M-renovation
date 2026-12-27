import { Home as HomeIcon, ChevronRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:text-white inline-flex items-center gap-1">
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-red-400 font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">1. Identification de l’entreprise</h2>
            <p>
              <strong>Nom commercial :</strong> {SITE_INFO.brandName}<br />
              <strong>Contact :</strong> {SITE_INFO.contactName}<br />
              <strong>Téléphone :</strong>{' '}
              <a href={SITE_INFO.phoneHref} className="text-red-700 font-semibold tabular-nums">{SITE_INFO.phoneDisplay}</a>
              <br />
              <strong>Activité :</strong> peinture, rénovation, revêtements de sols et muraux,
              aménagement de salle de bain et cuisine.<br />
              <strong>Informations légales à compléter :</strong> forme juridique, numéro SIRET,
              adresse professionnelle et e-mail seront ajoutés ici avant la mise en ligne définitive.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">2. Demandes de devis et données personnelles</h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, numéro de téléphone,
              commune et description du projet) servent uniquement à traiter votre demande.
              Elles sont transmises par e-mail à Horama Studio (tbanhng@gmail.com), qui les
              transmet à {SITE_INFO.brandName} pour vous recontacter. Elles ne sont ni
              revendues ni cédées à des tiers.
            </p>
            <p className="mt-2">
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez
              d’un droit d’accès, de rectification et de suppression de vos données personnelles
              en nous contactant par téléphone au{' '}
              <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span>.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">3. Photos et contenus</h2>
            <p>
              Les photos présentées sur ce site sont des exemples d’ambiance. Elles seront
              remplacées par les photos de chantiers de {SITE_INFO.brandName} avant la mise en ligne définitive.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">4. Zone d’intervention</h2>
            <p>
              {SITE_INFO.zoneNote} : la zone précise sera précisée sur ce site. En attendant,
              la confirmation du déplacement se fait par téléphone au{' '}
              <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
