import { CategoryInfo } from '../types/book';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'fiction',
    name: 'Badiiy adabiyot',
    subtitle: 'Zamonaviy nasr, romanlar va hikoyalar',
    motif: 'quill',
  },
  {
    id: 'business',
    name: 'Biznes',
    subtitle: 'Strategiya, iqtisodiyot va boshqaruv',
    motif: 'pyramid',
  },
  {
    id: 'history',
    name: 'Tarix',
    subtitle: 'Tamaddunlar solnomasi va tarixiy tahlil',
    motif: 'arch',
  },
  {
    id: 'science',
    name: 'Fan',
    subtitle: 'Koinot, fizika, biologiya va kashfiyotlar',
    motif: 'orbit',
  },
  {
    id: 'technology',
    name: 'Texnologiya',
    subtitle: 'Muhandislik, algoritmlar va raqamli davr',
    motif: 'grid',
  },
  {
    id: 'psychology',
    name: 'Psixologiya',
    subtitle: 'Ong tabiati, xotira va ruhiy muvozanat',
    motif: 'mind',
  },
  {
    id: 'education',
    name: "Ta'lim",
    subtitle: 'Pedagogika, tadqiqot usullari va tilshunoslik',
    motif: 'scroll',
  },
  {
    id: 'children',
    name: 'Bolalar adabiyoti',
    subtitle: 'Ertaklar, qissalar va yosh kitobxonlar olami',
    motif: 'botanical',
  },
  {
    id: 'literature',
    name: 'Mumtoz adabiyot',
    subtitle: "O'zbek va jahon mumtoz merosi",
    motif: 'folio',
  },
  {
    id: 'biography',
    name: 'Biografiya',
    subtitle: 'Buyuk siymolar hayoti va xotiralari',
    motif: 'portrait',
  },
  {
    id: 'personal-development',
    name: 'Shaxsiy rivojlanish',
    subtitle: 'Odatlar, intizom va samarali hayot',
    motif: 'compass',
  },
  {
    id: 'philosophy',
    name: 'Falsafa',
    subtitle: 'Tafakkur tarixi, axloq va mantiq',
    motif: 'column',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryInfo['id'], CategoryInfo>;
