export const SITE_INFO = {
  brandName: '2M RÉNOVATION',
  shortBrand: '2M Rénovation',
  contactName: 'Mohamed Moha',
  slogan: 'En toute confiance',
  tagline: 'Peinture, rénovation, revêtements de sols et muraux, aménagement de salle de bain et cuisine.',
  phoneDisplay: '06 27 06 16 56',
  phoneHref: 'tel:+33627061656',
  whatsappHref:
    'https://wa.me/33627061656?text=' +
    encodeURIComponent('Bonjour, je souhaite un devis gratuit pour des travaux de peinture / rénovation.'),
  zoneNote: 'Zone d’intervention à confirmer',
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export const IMAGES = {
  hero: u('1600607687939-ce8a6c25118c'),
  peinture: u('1562259949-e8e7689d7828'),
  peinture2: u('1589939705384-5185137a7f0f'),
  renovation: u('1600210492486-724fe5c67fb0'),
  interieur: u('1616486338812-3dadae4b4ace'),
  interieur2: u('1618221195710-dd6b41faaea6'),
  interieur3: u('1600121848594-d8644e57abab'),
  chambre: u('1567016432779-094069958ea5'),
  salleDeBain: u('1620626011761-996317b8d101'),
  salleDeBain2: u('1600566752355-35792bedcfea'),
  salleDeBain3: u('1552321554-5fefe8c9ef14'),
  cuisine: u('1556911220-bff31c812dba'),
  solsMurs: u('1600566753086-00f18fb6b3ea'),
  sejour: u('1600607687920-4e2a09cf159d'),
};

export interface ServiceItem {
  id: string; index: string; category: 'renovation' | 'pieces';
  title: string; shortTitle: string; tagline: string; description: string;
  image: string; imageAlt: string; deliverables: string[]; idealFor: string; estimatedDelay: string;
}

export const RENOVATION_SERVICES: ServiceItem[] = [
  {
    id: 'peinture', index: '01', category: 'renovation',
    title: 'Tous travaux de peinture', shortTitle: 'Peinture',
    tagline: 'Rafraîchir une pièce ou repeindre un logement entier, avec des finitions soignées.',
    description: 'Préparation des supports, protection des sols et du mobilier, puis application soignée de la peinture : 2M RÉNOVATION réalise vos travaux de peinture pour redonner un coup de neuf à vos pièces de vie, chambres et couloirs.',
    image: IMAGES.peinture, imageAlt: 'Travaux de peinture intérieure au rouleau',
    deliverables: ['Préparation et protection des surfaces avant peinture', 'Peinture des murs et plafonds', 'Finitions soignées, pièce par pièce ou logement entier', 'Nettoyage du chantier en fin d’intervention'],
    idealFor: 'Pièce à rafraîchir, emménagement, remise en état avant location ou vente.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
  {
    id: 'renovation', index: '02', category: 'renovation',
    title: 'Tous travaux de rénovation', shortTitle: 'Rénovation',
    tagline: 'Rénovation partielle ou complète de vos espaces intérieurs.',
    description: 'De la simple remise en état à la rénovation plus complète, 2M RÉNOVATION vous accompagne dans la transformation de votre intérieur, avec un interlocuteur unique du premier appel aux finitions.',
    image: IMAGES.renovation, imageAlt: 'Intérieur rénové lumineux',
    deliverables: ['Échange direct pour définir vos besoins et vos priorités', 'Rénovation d’une pièce ou de plusieurs espaces', 'Coordination des travaux de peinture et de revêtements', 'Finitions et nettoyage avant livraison'],
    idealFor: 'Logement à moderniser, pièce à repenser, intérieur fatigué à remettre au goût du jour.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
  {
    id: 'revetements-sols', index: '03', category: 'renovation',
    title: 'Revêtements de sols', shortTitle: 'Sols',
    tagline: 'Un nouveau sol change tout le caractère d’une pièce.',
    description: 'Pose de revêtements de sols dans vos pièces de vie, chambres, cuisine ou salle de bain, avec une préparation du support et des finitions propres au niveau des seuils et des plinthes.',
    image: IMAGES.solsMurs, imageAlt: 'Sol et intérieur rénovés',
    deliverables: ['Préparation du support avant pose', 'Pose du revêtement de sol choisi avec vous', 'Finitions aux seuils et raccords', 'Chantier laissé propre'],
    idealFor: 'Sol usé ou daté, changement d’ambiance, fin de rénovation d’une pièce.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
  {
    id: 'revetements-muraux', index: '04', category: 'renovation',
    title: 'Revêtements muraux', shortTitle: 'Murs',
    tagline: 'Murs nets, couleurs et matières qui donnent du caractère à votre intérieur.',
    description: 'Revêtements muraux et finitions décoratives pour habiller vos murs : préparation soignée des supports, pose précise et raccords soignés pour un résultat propre et durable.',
    image: IMAGES.interieur2, imageAlt: 'Mur et décoration d’un intérieur rénové',
    deliverables: ['Préparation des murs avant pose', 'Pose du revêtement mural choisi', 'Raccords et finitions soignés', 'Conseils d’association avec la peinture et le sol'],
    idealFor: 'Mur d’accent, couloir, chambre ou séjour à personnaliser.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
];

export const PIECES_SERVICES: ServiceItem[] = [
  {
    id: 'salle-de-bain', index: '01', category: 'pieces',
    title: 'Aménagement de salle de bain', shortTitle: 'Salle de bain',
    tagline: 'Une salle de bain pratique, propre et agréable au quotidien.',
    description: '2M RÉNOVATION aménage et rénove votre salle de bain : revêtements de sols et de murs, peinture adaptée aux pièces humides et finitions soignées autour des équipements.',
    image: IMAGES.salleDeBain, imageAlt: 'Salle de bain moderne rénovée',
    deliverables: ['Revêtements de sols et muraux de la salle de bain', 'Peinture et finitions adaptées à la pièce', 'Aménagement pensé pour le confort au quotidien', 'Nettoyage complet en fin de chantier'],
    idealFor: 'Salle de bain datée, revêtements à refaire, pièce à moderniser.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
  {
    id: 'cuisine', index: '02', category: 'pieces',
    title: 'Aménagement de cuisine', shortTitle: 'Cuisine',
    tagline: 'Une cuisine fonctionnelle et accueillante, du sol aux murs.',
    description: 'Rénovation et aménagement de cuisine : revêtements de sols et de murs, peinture et finitions, pour une pièce centrale de la maison aussi belle que pratique.',
    image: IMAGES.cuisine, imageAlt: 'Cuisine moderne aménagée',
    deliverables: ['Revêtements de sols et muraux de la cuisine', 'Peinture et finitions soignées', 'Aménagement adapté à votre façon de cuisiner', 'Chantier propre, prêt à vivre'],
    idealFor: 'Cuisine à moderniser, sols et murs à refaire, nouvel aménagement.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
  {
    id: 'sols-murs-pieces', index: '03', category: 'pieces',
    title: 'Sols et murs des pièces de vie', shortTitle: 'Sols & murs',
    tagline: 'La touche finale qui harmonise salle de bain, cuisine et pièces de vie.',
    description: 'Pour un résultat cohérent dans tout le logement, les revêtements de sols et muraux sont coordonnés avec la peinture et l’aménagement de chaque pièce.',
    image: IMAGES.sejour, imageAlt: 'Séjour rénové avec sols et murs harmonisés',
    deliverables: ['Harmonisation des sols, murs et peintures', 'Finitions coordonnées d’une pièce à l’autre', 'Travail soigné, du premier coup de rouleau aux retouches', 'Devis gratuit avant tout engagement'],
    idealFor: 'Rénovation globale, harmonisation après travaux, finitions finales.',
    estimatedDelay: 'Devis gratuit, intervention rapide',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...RENOVATION_SERVICES, ...PIECES_SERVICES];

export interface ProjectItem {
  id: string; title: string; locationLabel: string;
  category: 'peinture' | 'renovation' | 'salle-de-bain' | 'cuisine';
  categoryLabel: string; summary: string; note: string; details: string[];
  image: string; imageAlt: string;
}

const ambianceNote = 'Photo d’ambiance, à remplacer par les photos de chantiers';
export const PROJECTS: ProjectItem[] = [
  { id: 'ambiance-peinture', title: 'Peinture intérieure', locationLabel: 'Exemple d’ambiance', category: 'peinture', categoryLabel: 'Peinture', summary: 'Des murs nets et une couleur qui transforme la pièce : l’ambiance que peut apporter un travail de peinture soigné.', note: ambianceNote, details: ['Préparation des supports', 'Peinture murs et plafonds', 'Finitions soignées'], image: IMAGES.peinture2, imageAlt: 'Exemple d’ambiance peinture intérieure' },
  { id: 'ambiance-renovation', title: 'Rénovation d’intérieur', locationLabel: 'Exemple d’ambiance', category: 'renovation', categoryLabel: 'Rénovation', summary: 'Un intérieur remis au goût du jour : sols, murs et peinture coordonnés pour un résultat harmonieux.', note: ambianceNote, details: ['Sols et murs coordonnés', 'Peinture', 'Finitions propres'], image: IMAGES.interieur, imageAlt: 'Exemple d’ambiance rénovation d’intérieur' },
  { id: 'ambiance-salle-de-bain', title: 'Salle de bain moderne', locationLabel: 'Exemple d’ambiance', category: 'salle-de-bain', categoryLabel: 'Salle de bain', summary: 'Revêtements et finitions pour une salle de bain pratique, lumineuse et facile à entretenir.', note: ambianceNote, details: ['Revêtements sols et murs', 'Finitions soignées', 'Aménagement pratique'], image: IMAGES.salleDeBain2, imageAlt: 'Exemple d’ambiance salle de bain moderne' },
  { id: 'ambiance-cuisine', title: 'Cuisine aménagée', locationLabel: 'Exemple d’ambiance', category: 'cuisine', categoryLabel: 'Cuisine', summary: 'Une cuisine accueillante où les sols, les murs et la peinture mettent l’aménagement en valeur.', note: ambianceNote, details: ['Revêtements sols et murs', 'Peinture', 'Aménagement fonctionnel'], image: IMAGES.cuisine, imageAlt: 'Exemple d’ambiance cuisine aménagée' },
];

export interface GalleryPhoto {
  id: string; src: string; alt: string; label: string;
  category: 'peinture' | 'renovation' | 'salle-de-bain' | 'cuisine'; categoryLabel: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'gal-peinture', src: IMAGES.peinture, alt: 'Exemple d’ambiance peinture au rouleau', label: 'Peinture intérieure', category: 'peinture', categoryLabel: 'Peinture' },
  { id: 'gal-sejour', src: IMAGES.sejour, alt: 'Exemple d’ambiance séjour rénové', label: 'Séjour rénové', category: 'renovation', categoryLabel: 'Rénovation' },
  { id: 'gal-salle-de-bain', src: IMAGES.salleDeBain, alt: 'Exemple d’ambiance salle de bain', label: 'Salle de bain', category: 'salle-de-bain', categoryLabel: 'Salle de bain' },
  { id: 'gal-cuisine', src: IMAGES.cuisine, alt: 'Exemple d’ambiance cuisine', label: 'Cuisine aménagée', category: 'cuisine', categoryLabel: 'Cuisine' },
  { id: 'gal-chambre', src: IMAGES.chambre, alt: 'Exemple d’ambiance chambre rénovée', label: 'Chambre', category: 'renovation', categoryLabel: 'Rénovation' },
  { id: 'gal-murs', src: IMAGES.interieur2, alt: 'Exemple d’ambiance revêtement mural', label: 'Revêtements muraux', category: 'peinture', categoryLabel: 'Murs' },
  { id: 'gal-salle-de-bain-2', src: IMAGES.salleDeBain3, alt: 'Exemple d’ambiance salle de bain lumineuse', label: 'Salle de bain lumineuse', category: 'salle-de-bain', categoryLabel: 'Salle de bain' },
  { id: 'gal-interieur', src: IMAGES.interieur3, alt: 'Exemple d’ambiance intérieur rénové', label: 'Intérieur harmonieux', category: 'renovation', categoryLabel: 'Rénovation' },
  { id: 'gal-sols', src: IMAGES.solsMurs, alt: 'Exemple d’ambiance revêtement de sol', label: 'Revêtements de sols', category: 'renovation', categoryLabel: 'Sols' },
  { id: 'gal-peinture-2', src: IMAGES.peinture2, alt: 'Exemple d’ambiance travaux de peinture', label: 'Finitions peinture', category: 'peinture', categoryLabel: 'Peinture' },
];

export const PROCESS_STEPS = [
  { number: '01', title: 'Prise de contact directe', description: 'Appelez le 06 27 06 16 56 ou envoyez votre demande par WhatsApp. Vous échangez directement avec Mohamed.' },
  { number: '02', title: 'Échange sur votre projet', description: 'Décrivez vos travaux et, si possible, envoyez des photos des pièces concernées pour préparer au mieux le devis.' },
  { number: '03', title: 'Devis gratuit', description: 'Un devis gratuit et sans engagement vous est proposé avant le lancement des travaux.' },
  { number: '04', title: 'Travaux soignés', description: 'Intervention rapide, travail soigné et chantier laissé propre, jusqu’aux finitions.' },
];

export const COMMITMENTS = [
  { title: 'Travail soigné', detail: 'Préparation des supports, protection des surfaces et finitions propres : le soin du détail fait la différence.' },
  { title: 'Devis gratuit', detail: 'Demandez votre devis gratuitement et sans engagement, par téléphone ou par WhatsApp.' },
  { title: 'Intervention rapide', detail: 'Un échange direct et une intervention rapide pour faire avancer votre projet sans attendre.' },
  { title: 'En toute confiance', detail: 'Peinture, rénovation, sols et murs, salle de bain et cuisine : un seul interlocuteur, en toute confiance.' },
];

export const HOME_FAQS = [
  { question: 'Quelles prestations propose 2M RÉNOVATION ?', answer: 'Tous travaux de peinture, tous travaux de rénovation, revêtements de sols et muraux, ainsi que l’aménagement de salle de bain et de cuisine.' },
  { question: 'Le devis est-il gratuit ?', answer: 'Oui, le devis est gratuit et sans engagement. Appelez le 06 27 06 16 56 ou envoyez votre demande par WhatsApp pour décrire votre projet.' },
  { question: 'Comment se passe le premier contact ?', answer: 'Vous échangez directement avec Mohamed au 06 27 06 16 56. Pensez à préparer quelques photos des pièces concernées : elles aident à préparer un devis juste.' },
  { question: 'Dans quelle zone intervenez-vous ?', answer: 'La zone d’intervention sera précisée très bientôt sur ce site. En attendant, appelez le 06 27 06 16 56 pour confirmer le déplacement sur votre commune.' },
];
