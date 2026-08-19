// Images imported from assets - All images strictly contain NO humans (pure decor, gastronomy, tableware)
import heroEmptyHallImg from '../assets/images/hero_empty_hall_1787013602935.jpg';
import weddingDecorPureImg from '../assets/images/wedding_decor_pure_1787013617234.jpg';
import pastillaImg from '../assets/images/gastronomy_pastilla_1787008181091.jpg';
import tagineImg from '../assets/images/gastronomy_tagine_1787008192626.jpg';
import pastriesTeaImg from '../assets/images/pastries_tea_1787008202018.jpg';
import moroccanSaladsImg from '../assets/images/moroccan_salads_1787008225407.jpg';
import savoirFaireImg from '../assets/images/savoir_faire_decor_1787012806655.jpg';
import receptionsDecorImg from '../assets/images/receptions_decor_1787012818308.jpg';

export interface ServiceItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Mariages' | 'Cuisine' | 'Tables & Décoration' | 'Réceptions';
  image: string;
  caption: string;
}

export const BRAND = {
  name: 'TRAITEUR DÉLICE HAJAR',
  shortName: 'DÉLICE HAJAR',
  headline: 'L’Art de recevoir, le goût de l’exception',
  subheadline:
    'Traiteur Délice Hajar accompagne vos plus beaux événements avec une cuisine raffinée, un service soigné et une attention particulière à chaque détail.',
  phoneDisplay: '07 68 10 34 90',
  rawPhone: '0768103490',
  whatsappUrl: 'https://wa.me/33768103490',
  whatsappAppointmentUrl: 'https://wa.me/33768103490?text=Bonjour%20D%C3%A9lice%20Hajar,%20je%20souhaite%20prendre%20rendez-vous%20pour%20mon%20%C3%A9v%C3%A9nement.',
  instagram: '@delice_hajar',
  instagramUrl: 'https://www.instagram.com/delice_hajar',
  logo: '/logo.svg',
};

export const IMAGES = {
  hero: heroEmptyHallImg,
  wedding: weddingDecorPureImg,
  pastilla: pastillaImg,
  tagine: tagineImg,
  pastriesTea: pastriesTeaImg,
  salads: moroccanSaladsImg,
  savoirFaire: savoirFaireImg,
  receptions: receptionsDecorImg,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'mariages',
    number: '01',
    tag: 'Prestige & Émotion',
    title: 'Mariages',
    description: 'Une réception élégante pensée dans les moindres détails.',
    image: weddingDecorPureImg,
  },
  {
    id: 'baptemes',
    number: '02',
    tag: 'Tradition & Douceur',
    title: 'Baptêmes',
    description: 'Un accompagnement raffiné pour célébrer vos moments précieux.',
    image: pastriesTeaImg,
  },
  {
    id: 'anniversaires',
    number: '03',
    tag: 'Festif & Gourmand',
    title: 'Anniversaires',
    description: 'Une expérience gourmande adaptée à votre événement.',
    image: tagineImg,
  },
  {
    id: 'professionnels',
    number: '04',
    tag: 'Corporate & Élégance',
    title: 'Réunions & Événements professionnels',
    description: 'Une prestation soignée pour vos rendez-vous professionnels.',
    image: receptionsDecorImg,
  },
  {
    id: 'receptions-privees',
    number: '05',
    tag: 'Sur Mesure & Intimiste',
    title: 'Réceptions privées',
    description: 'Des menus adaptés à vos envies et au caractère de votre événement.',
    image: savoirFaireImg,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Réception de Mariage Majestueuse',
    category: 'Mariages',
    image: weddingDecorPureImg,
    caption: 'Mise en scène florale et lustres en cristal pour une soirée inoubliable.',
  },
  {
    id: 'gal-2',
    title: 'Pastilla Gastronomique Fait Maison',
    category: 'Cuisine',
    image: pastillaImg,
    caption: 'Finesse du feuilletage et arômes équilibrés de cannelle et d’amandes.',
  },
  {
    id: 'gal-3',
    title: 'Banquet & Scénographie de Table',
    category: 'Tables & Décoration',
    image: heroEmptyHallImg,
    caption: 'Harmonie des teintes bordeaux, champagne et bougies marocaines.',
  },
  {
    id: 'gal-4',
    title: 'Tagine Royal à la Fleur de Safran',
    category: 'Cuisine',
    image: tagineImg,
    caption: 'Cuisson lente traditionnelle et garnitures caramélisées.',
  },
  {
    id: 'gal-5',
    title: 'Art de la Table & Cérémonie du Thé',
    category: 'Tables & Décoration',
    image: savoirFaireImg,
    caption: 'Théière artisanale ciselée et verres à thé dorés.',
  },
  {
    id: 'gal-6',
    title: 'Plateau Impérial de Pâtisseries Marocaines',
    category: 'Cuisine',
    image: pastriesTeaImg,
    caption: 'Mignardises artisanales confectionnées avec des ingrédients nobles.',
  },
  {
    id: 'gal-7',
    title: 'Palette de Salades Gourmandes',
    category: 'Cuisine',
    image: moroccanSaladsImg,
    caption: 'Fraîcheur des épices et dressage contemporain.',
  },
  {
    id: 'gal-8',
    title: 'Décoration & Centres de Table Prestigieux',
    category: 'Réceptions',
    image: receptionsDecorImg,
    caption: 'L’art du détail floral au service de vos réceptions.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: weddingDecorPureImg,
    title: 'Décoration féerique & réception de mariage',
    likes: 'Mariage d’Exception',
  },
  {
    id: 'ig-2',
    image: pastillaImg,
    title: 'L’incontournable pastilla croustillante',
    likes: 'Gastronomie',
  },
  {
    id: 'ig-3',
    image: heroEmptyHallImg,
    title: 'Ambiance chaleureuse et lumineuse',
    likes: 'Art de la table',
  },
  {
    id: 'ig-4',
    image: tagineImg,
    title: 'Tagine fondant aux fruits secs',
    likes: 'Cuisine Marocaine',
  },
  {
    id: 'ig-5',
    image: pastriesTeaImg,
    title: 'Thé à la menthe & douceurs orientales',
    likes: 'Pâtisserie Fine',
  },
  {
    id: 'ig-6',
    image: moroccanSaladsImg,
    title: 'Assortiment de délices froids',
    likes: 'Saveurs & Couleurs',
  },
];
