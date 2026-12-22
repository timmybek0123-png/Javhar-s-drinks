import type { CategoryId, CategoryItem, Language, ProductItem } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_beverage_cellar_1797951158002.jpg';
export const DELIVERY_IMAGE = '/src/assets/images/service_delivery_courier_1797951850491.jpg';

export const PHONE_DISPLAY = '+998 91 890 60 82';
export const PHONE_RAW = '918906082';
export const PHONE_TEL = 'tel:+998918906082';

export const FREE_DELIVERY_THRESHOLD = 300000;
export const STANDARD_DELIVERY_FEE = 25000;

export const STITCH_COLA_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBEv8x3DNZlUsE_CeBjqkNlVuFvCChmF_yexNubdkWV6Mob8TSaMAKIjR22PPK33EOFr8EeFhkp3K7oWCIArWrQpBRJxseS22MCB6rEvfw6K9QO4xUtVnIWPQz6eOwUFQRI4tabTQHjTfms-k4fZtlCAQcn17pTPa3YZUDwQ3pR8LquqHZd2Oj0rfsCgsBJK9_jJRKJ4KLn_XyDEmSLeZ36RSveKgIq_nYJITSLJgda7eWOGhF7hB4Q';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'soft',
    name: { uz: 'Alkogolsiz ichimliklar', ru: 'Безалкогольные напитки' },
    shortName: { uz: 'Alkogolsiz', ru: 'Безалкогольные' },
    meta: { uz: 'Sovuq choy, limonad, kvas', ru: 'Холодный чай, лимонад, квас' },
    description: {
      uz: 'Kundalik iste’mol va savdo nuqtalari uchun sovuq choylar, klassik limonadlar va tabiiy ichimliklar.',
      ru: 'Холодный чай, классические лимонады и освежающие напитки для розницы и магазинов.',
    },
    icon: 'local_drink',
    is21Plus: false,
    showOnMobileQuickGrid: true,
  },
  {
    id: 'carbonated',
    name: { uz: 'Gazlangan ichimliklar', ru: 'Газированные напитки' },
    shortName: { uz: 'Gazlangan', ru: 'Газированные' },
    meta: { uz: 'Shisha, banka va PET', ru: 'Стекло, банка и PET' },
    description: {
      uz: 'Mashhur jahon brendlarining shisha va PET qadoqdagi gazlangan ichimliklari hamda bar toniklari.',
      ru: 'Популярные газированные напитки мировых брендов в стекле, банках и PET, а также тоники для баров.',
    },
    icon: 'bubble_chart',
    is21Plus: false,
  },
  {
    id: 'juices',
    name: { uz: 'Sharbatlar', ru: 'Соки' },
    shortName: { uz: 'Sharbatlar', ru: 'Соки' },
    meta: { uz: '100% tabiiy va nektarlar', ru: '100% натуральные и нектары' },
    description: {
      uz: 'Shisha va Tetra Pak idishlardagi to‘g‘ridan-to‘g‘ri siqilgan anor, olma, apelsin va gilos sharbatlari.',
      ru: 'Соки прямого отжима и нектары в стекле и Tetra Pak: гранат, яблоко, апельсин и вишня.',
    },
    icon: 'nutrition',
    is21Plus: false,
  },
  {
    id: 'energy',
    name: { uz: 'Energetik ichimliklar', ru: 'Энергетические напитки' },
    shortName: { uz: 'Energetik', ru: 'Энергетики' },
    meta: { uz: 'Alyuminiy banka · 24 dona/blok', ru: 'Алюминиевая банка · 24 шт/блок' },
    description: {
      uz: 'Yevropa va mahalliy bozorning eng talabgir energetik ichimliklari blok va dona ko‘rinishida.',
      ru: 'Востребованные энергетические напитки в банках поштучно и оптовыми блоками по 24 шт.',
    },
    icon: 'bolt',
    is21Plus: false,
    showOnMobileQuickGrid: true,
  },
  {
    id: 'water',
    name: { uz: 'Suvlar', ru: 'Вода' },
    shortName: { uz: 'Suvlar', ru: 'Вода' },
    meta: { uz: 'Mineral, gazlangan va gazsiz', ru: 'Минеральная, с газом и без' },
    description: {
      uz: 'Shisha va PET qadoqdagi premium mineral suvlar — HoReCa va uyga yetkazib berish uchun ideal.',
      ru: 'Премиальная минеральная и столовая вода в стекле и PET для HoReCa и доставки на дом.',
    },
    icon: 'water_drop',
    is21Plus: false,
  },
  {
    id: 'cheese_sticks',
    name: { uz: 'Sirniy palochkalar', ru: 'Сырные палочки' },
    shortName: { uz: 'Sirniy palochka', ru: 'Сырные палочки' },
    meta: { uz: 'Faqat sirniy palochka turlari', ru: 'Только сырные палочки' },
    description: {
      uz: 'Faqat saralangan sirniy palochkalar: dudlangan, klassik, paprikali va katta qadoqdagi yangi partiyalar.',
      ru: 'Только отборные сырные палочки: копчёные, классические, с паприкой и в большой упаковке.',
    },
    icon: 'cheese',
    is21Plus: false,
    isNew: true,
    showOnMobileQuickGrid: true,
  },
  {
    id: 'chocolate',
    name: { uz: 'Shokoladlar', ru: 'Шоколад' },
    shortName: { uz: 'Shokoladlar', ru: 'Шоколад' },
    meta: { uz: 'Snickers, Bounty, tyomniy', ru: 'Snickers, Bounty, тёмный' },
    description: {
      uz: 'Snickers, Bounty, tyomniy (achchiq) 72% va 85% shokoladlar, sutli plitkalar hamda sovg‘a assortilari.',
      ru: 'Snickers, Bounty, тёмный (горький) шоколад 72% и 85%, молочные плитки и подарочные наборы.',
    },
    icon: 'chocolate',
    is21Plus: false,
    isNew: true,
    showOnMobileQuickGrid: true,
  },
  {
    id: 'beer',
    name: { uz: 'Pivo (21+)', ru: 'Пиво (21+)' },
    shortName: { uz: 'Pivo (21+)', ru: 'Пиво (21+)' },
    meta: { uz: 'Kraft va klassik · 21+', ru: 'Крафт и классика · 21+' },
    description: {
      uz: 'O‘RQ-844 qonuniga muvofiq 21+ toifadagi lager, bug‘doyli va import kraft pivo turlari.',
      ru: 'Лагеры, пшеничное и импортное крафтовое пиво категории 21+ в соответствии с законом ЗРУ-844.',
    },
    icon: 'sports_bar',
    is21Plus: true,
  },
  {
    id: 'wine',
    name: { uz: 'Vino (21+)', ru: 'Вино (21+)' },
    shortName: { uz: 'Vino (21+)', ru: 'Вино (21+)' },
    meta: { uz: 'Qizil, oq, ko‘pikli · 21+', ru: 'Красное, белое, игристое · 21+' },
    description: {
      uz: 'Gruziya, Italiya va mahalliy vinochilikning quruq, yarim shirin hamda ko‘pikli kolleksiyasi.',
      ru: 'Коллекция сухих, полусладких и игристых вин Грузии, Италии и ведущих виноделен.',
    },
    icon: 'wine_bar',
    is21Plus: true,
  },
  {
    id: 'spirits',
    name: { uz: 'Boshqa alkogol (21+)', ru: 'Крепкий алкоголь (21+)' },
    shortName: { uz: 'Boshqa (21+)', ru: 'Крепкие (21+)' },
    meta: { uz: 'Konyak, viski, jin · 21+', ru: 'Коньяк, виски, джин · 21+' },
    description: {
      uz: 'Sertifikatlangan konyak, viski, aroq va jin turlari — aksiz nazoratidan o‘tgan asl mahsulotlar.',
      ru: 'Сертифицированный коньяк, виски, водка и джин с официальным акцизным контролем.',
    },
    icon: 'liquor',
    is21Plus: true,
  },
];

export const PRODUCTS: ProductItem[] = [
  // 1. Alkogolsiz ichimliklar (4 items)
  {
    id: 'lipton-peach-ice-tea-05',
    name: 'Lipton Ice Tea Shaftoli',
    brand: 'Lipton',
    category: 'soft',
    categoryLabel: { uz: 'Alkogolsiz', ru: 'Безалкогольные' },
    volume: '0.5 L',
    packSize: 12,
    retailPrice: 9500,
    wholesalePrice: 7400,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: true,
    silhouette: 'cola',
    origin: { uz: 'O‘zbekiston · Sovuq choy', ru: 'Узбекистан · Холодный чай' },
    accentHex: '#C2781F',
  },
  {
    id: 'lipton-lemon-ice-tea-10',
    name: 'Lipton Ice Tea Limon',
    brand: 'Lipton',
    category: 'soft',
    categoryLabel: { uz: 'Alkogolsiz', ru: 'Безалкогольные' },
    volume: '1.0 L',
    packSize: 6,
    retailPrice: 14500,
    wholesalePrice: 11800,
    wholesaleMinUnits: 6,
    is21Plus: false,
    featured: false,
    silhouette: 'cola',
    origin: { uz: 'O‘zbekiston · Tetiklantiruvchi choy', ru: 'Узбекистан · Освежающий чай' },
    accentHex: '#9A7B16',
  },
  {
    id: 'fuse-tea-mango-05',
    name: 'Fuse Tea Mango Ananas',
    brand: 'Fuse Tea',
    category: 'soft',
    categoryLabel: { uz: 'Alkogolsiz', ru: 'Безалкогольные' },
    volume: '0.5 L',
    packSize: 12,
    retailPrice: 10500,
    wholesalePrice: 8200,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'cola',
    origin: { uz: 'O‘zbekiston · Yashil choy', ru: 'Узбекистан · Зелёный чай' },
    accentHex: '#2E7D54',
  },
  {
    id: 'tarhun-glass-lemonade-05',
    name: 'Natakhtari Tarhun Limonad',
    brand: 'Natakhtari',
    category: 'soft',
    categoryLabel: { uz: 'Alkogolsiz', ru: 'Безалкогольные' },
    volume: '0.5 L',
    packSize: 20,
    retailPrice: 16000,
    wholesalePrice: 12900,
    wholesaleMinUnits: 20,
    is21Plus: false,
    featured: false,
    silhouette: 'water',
    origin: { uz: 'Gruziya · Shisha idish', ru: 'Грузия · Стеклянная бутылка' },
    accentHex: '#1F6F4E',
  },

  // 2. Gazlangan ichimliklar (4 items)
  {
    id: 'coca-cola-glass-05',
    name: 'Coca-Cola Classic Shisha',
    brand: 'Coca-Cola',
    category: 'carbonated',
    categoryLabel: { uz: 'Gazlangan', ru: 'Газированные' },
    volume: '0.5 L',
    packSize: 12,
    retailPrice: 11500,
    wholesalePrice: 8900,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: true,
    image: STITCH_COLA_IMAGE,
    silhouette: 'cola',
    origin: { uz: 'O‘zbekiston · Klassik retsept', ru: 'Узбекистан · Классический рецепт' },
    accentHex: '#9C1C1C',
  },
  {
    id: 'pepsi-zero-can-033',
    name: 'Pepsi Zero Sugar Banka',
    brand: 'Pepsi',
    category: 'carbonated',
    categoryLabel: { uz: 'Gazlangan', ru: 'Газированные' },
    volume: '0.33 L',
    packSize: 24,
    retailPrice: 8500,
    wholesalePrice: 6700,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: false,
    silhouette: 'can',
    origin: { uz: 'O‘zbekiston · Shakarsiz', ru: 'Узбекистан · Без сахара' },
    accentHex: '#13294B',
  },
  {
    id: 'schweppes-tonic-033',
    name: 'Schweppes Indian Tonic',
    brand: 'Schweppes',
    category: 'carbonated',
    categoryLabel: { uz: 'Gazlangan', ru: 'Газированные' },
    volume: '0.33 L',
    packSize: 24,
    retailPrice: 13500,
    wholesalePrice: 10500,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: false,
    silhouette: 'can',
    origin: { uz: 'Turkiya · Bar va kokteyllar uchun', ru: 'Турция · Для баров и коктейлей' },
    accentHex: '#C88A2B',
  },
  {
    id: 'fanta-orange-15',
    name: 'Fanta Apelsin PET',
    brand: 'Fanta',
    category: 'carbonated',
    categoryLabel: { uz: 'Gazlangan', ru: 'Газированные' },
    volume: '1.5 L',
    packSize: 6,
    retailPrice: 16500,
    wholesalePrice: 13400,
    wholesaleMinUnits: 6,
    is21Plus: false,
    featured: false,
    silhouette: 'cola',
    origin: { uz: 'O‘zbekiston · Oilaviy qadoq', ru: 'Узбекистан · Семейный формат' },
    accentHex: '#D16A14',
  },

  // 3. Sharbatlar (4 items)
  {
    id: 'grante-pomegranate-10',
    name: 'Grante Tabiiy Anor',
    brand: 'Grante',
    category: 'juices',
    categoryLabel: { uz: 'Sharbatlar', ru: 'Соки' },
    volume: '1.0 L',
    packSize: 6,
    retailPrice: 38000,
    wholesalePrice: 31500,
    wholesaleMinUnits: 6,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_pomegranate_juice_1797951159208.jpg',
    silhouette: 'juice',
    origin: { uz: 'Ozarbayjon · 100% siqilgan', ru: 'Азербайджан · Прямой отжим' },
    accentHex: '#8C1D2C',
  },
  {
    id: 'dina-apple-100-10',
    name: 'Dina Olma 100% Tabiiy',
    brand: 'Dina',
    category: 'juices',
    categoryLabel: { uz: 'Sharbatlar', ru: 'Соки' },
    volume: '1.0 L',
    packSize: 12,
    retailPrice: 15000,
    wholesalePrice: 12200,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'juice',
    origin: { uz: 'O‘zbekiston · Tetra Pak', ru: 'Узбекистан · Tetra Pak' },
    accentHex: '#4E7A27',
  },
  {
    id: 'j7-orange-10',
    name: 'J7 Apelsin Nektar',
    brand: 'J7',
    category: 'juices',
    categoryLabel: { uz: 'Sharbatlar', ru: 'Соки' },
    volume: '0.97 L',
    packSize: 12,
    retailPrice: 22500,
    wholesalePrice: 18500,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'juice',
    origin: { uz: 'Rossiya · Pulpa bilan', ru: 'Россия · С мякотью' },
    accentHex: '#D07712',
  },
  {
    id: 'bliss-cherry-10',
    name: 'Bliss Gilos Sharbati',
    brand: 'Bliss',
    category: 'juices',
    categoryLabel: { uz: 'Sharbatlar', ru: 'Соки' },
    volume: '1.0 L',
    packSize: 12,
    retailPrice: 14000,
    wholesalePrice: 11200,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'juice',
    origin: { uz: 'O‘zbekiston · Tabiiy meva', ru: 'Узбекистан · Натуральный вкус' },
    accentHex: '#7A192D',
  },

  // 4. Energetik ichimliklar (4 items)
  {
    id: 'red-bull-classic-033',
    name: 'Red Bull Classic',
    brand: 'Red Bull',
    category: 'energy',
    categoryLabel: { uz: 'Energetik', ru: 'Энергетик' },
    volume: '0.33 L',
    packSize: 24,
    retailPrice: 24000,
    wholesalePrice: 19200,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_energy_drink_1797951159924.jpg',
    silhouette: 'can',
    origin: { uz: 'Avstriya · Alyuminiy banka', ru: 'Австрия · Алюминиевая банка' },
    accentHex: '#183C85',
  },
  {
    id: 'red-bull-sugarfree-025',
    name: 'Red Bull Sugarfree',
    brand: 'Red Bull',
    category: 'energy',
    categoryLabel: { uz: 'Energetik', ru: 'Энергетик' },
    volume: '0.25 L',
    packSize: 24,
    retailPrice: 21000,
    wholesalePrice: 17000,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: false,
    silhouette: 'can',
    origin: { uz: 'Avstriya · Shakarsiz', ru: 'Австрия · Без сахара' },
    accentHex: '#25568E',
  },
  {
    id: 'adrenaline-rush-045',
    name: 'Adrenaline Rush Original',
    brand: 'Adrenaline',
    category: 'energy',
    categoryLabel: { uz: 'Energetik', ru: 'Энергетик' },
    volume: '0.45 L',
    packSize: 12,
    retailPrice: 17500,
    wholesalePrice: 14000,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'can',
    origin: { uz: 'O‘zbekiston · Klassik ta’m', ru: 'Узбекистан · Классический вкус' },
    accentHex: '#1B222C',
  },
  {
    id: 'flash-up-energy-045',
    name: 'Flash Up Ultra Energy',
    brand: 'Flash Up',
    category: 'energy',
    categoryLabel: { uz: 'Energetik', ru: 'Энергетик' },
    volume: '0.45 L',
    packSize: 12,
    retailPrice: 11000,
    wholesalePrice: 8600,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'can',
    origin: { uz: 'O‘zbekiston · Kafein va vitaminlar', ru: 'Узбекистан · Кофеин и витамины' },
    accentHex: '#214E3A',
  },

  // 5. Suvlar (4 items)
  {
    id: 'borjomi-mineral-05',
    name: 'Borjomi Mineral Suv',
    brand: 'IDS Borjomi',
    category: 'water',
    categoryLabel: { uz: 'Suvlar', ru: 'Вода' },
    volume: '0.5 L',
    packSize: 12,
    retailPrice: 14000,
    wholesalePrice: 10800,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_mineral_water_1797951158289.jpg',
    silhouette: 'water',
    origin: { uz: 'Gruziya · Tabiiy gazlangan', ru: 'Грузия · Природная газация' },
    accentHex: '#0F6B75',
  },
  {
    id: 'sanpellegrino-sparkling-075',
    name: 'San Pellegrino Sparkling',
    brand: 'San Pellegrino',
    category: 'water',
    categoryLabel: { uz: 'Suvlar', ru: 'Вода' },
    volume: '0.75 L',
    packSize: 12,
    retailPrice: 29000,
    wholesalePrice: 23500,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'water',
    origin: { uz: 'Italiya · HoReCa shisha', ru: 'Италия · Стекло для HoReCa' },
    accentHex: '#1F5E54',
  },
  {
    id: 'acqua-panna-still-05',
    name: 'Acqua Panna Gazsiz',
    brand: 'Acqua Panna',
    category: 'water',
    categoryLabel: { uz: 'Suvlar', ru: 'Вода' },
    volume: '0.5 L',
    packSize: 24,
    retailPrice: 21000,
    wholesalePrice: 16800,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: false,
    silhouette: 'water',
    origin: { uz: 'Italiya · Shisha idish', ru: 'Италия · Стеклянная бутылка' },
    accentHex: '#1B3B6B',
  },
  {
    id: 'chortoq-mineral-05',
    name: 'Chortoq Mineral Suv',
    brand: 'Chortoq',
    category: 'water',
    categoryLabel: { uz: 'Suvlar', ru: 'Вода' },
    volume: '0.5 L',
    packSize: 12,
    retailPrice: 7500,
    wholesalePrice: 5900,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: false,
    silhouette: 'water',
    origin: { uz: 'O‘zbekiston · Shifobaxsh suv', ru: 'Узбекистан · Лечебно-столовая' },
    accentHex: '#0A5E6E',
  },

  // 6. Sirniy palochkalar (4 items — faqat sirniy palochka!)
  {
    id: 'sirniy-palochka-dudlangan-100',
    name: 'Sirniy Palochka Dudlangan',
    brand: 'JAVHARS Snack',
    category: 'cheese_sticks',
    categoryLabel: { uz: 'Sirniy palochkalar', ru: 'Сырные палочки' },
    volume: '100 g',
    packSize: 10,
    retailPrice: 26000,
    wholesalePrice: 21000,
    wholesaleMinUnits: 10,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_cheese_sticks_smoked_1797951850312.jpg',
    silhouette: 'cheese',
    origin: { uz: 'O‘zbekiston · Tabiiy eman dudida', ru: 'Узбекистан · Натуральное копчение' },
    accentHex: '#B66F1A',
  },
  {
    id: 'sirniy-palochka-klassik-100',
    name: 'Sirniy Palochka Klassik',
    brand: 'JAVHARS Snack',
    category: 'cheese_sticks',
    categoryLabel: { uz: 'Sirniy palochkalar', ru: 'Сырные палочки' },
    volume: '100 g',
    packSize: 10,
    retailPrice: 25000,
    wholesalePrice: 20200,
    wholesaleMinUnits: 10,
    is21Plus: false,
    featured: true,
    silhouette: 'cheese',
    origin: { uz: 'O‘zbekiston · Mayin tuzli, yangi', ru: 'Узбекистан · Слабосолёные, свежие' },
    accentHex: '#C88A2B',
  },
  {
    id: 'sirniy-palochka-paprika-100',
    name: 'Sirniy Palochka Paprikali',
    brand: 'JAVHARS Snack',
    category: 'cheese_sticks',
    categoryLabel: { uz: 'Sirniy palochkalar', ru: 'Сырные палочки' },
    volume: '100 g',
    packSize: 10,
    retailPrice: 28000,
    wholesalePrice: 22800,
    wholesaleMinUnits: 10,
    is21Plus: false,
    featured: false,
    silhouette: 'cheese',
    origin: { uz: 'Achchiq paprika · Yangi partiya', ru: 'Копчёная паприка · Свежая партия' },
    accentHex: '#A6461D',
  },
  {
    id: 'sirniy-palochka-katta-200',
    name: 'Sirniy Palochka Katta Qadoq',
    brand: 'JAVHARS Snack',
    category: 'cheese_sticks',
    categoryLabel: { uz: 'Sirniy palochkalar', ru: 'Сырные палочки' },
    volume: '200 g',
    packSize: 6,
    retailPrice: 48000,
    wholesalePrice: 39500,
    wholesaleMinUnits: 6,
    is21Plus: false,
    featured: false,
    image: '/src/assets/images/prod_cheese_sticks_smoked_1797951850312.jpg',
    silhouette: 'cheese',
    origin: { uz: 'O‘zbekiston · Qulay oilaviy qadoq', ru: 'Узбекистан · Выгодная упаковка' },
    accentHex: '#9E6600',
  },

  // 7. Shokoladlar (8 items — Snickers, Bounty, Tyomniy shokoladlar!)
  {
    id: 'snickers-super-80',
    name: 'Snickers Super',
    brand: 'Snickers',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '80 g',
    packSize: 24,
    retailPrice: 14500,
    wholesalePrice: 11800,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_snickers_bar_1797952653076.jpg',
    silhouette: 'chocolate',
    origin: { uz: 'Yeryong‘oq, karamel va nuga · 24 dona/blok', ru: 'Арахис, карамель и нуга · 24 шт/блок' },
    accentHex: '#4A2511',
  },
  {
    id: 'bounty-trio-82',
    name: 'Bounty Trio',
    brand: 'Bounty',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '82 g',
    packSize: 24,
    retailPrice: 15000,
    wholesalePrice: 12200,
    wholesaleMinUnits: 24,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_bounty_bar_1797952654405.jpg',
    silhouette: 'chocolate',
    origin: { uz: 'Nozik kokosli ichlik · Sutli shokolad', ru: 'Нежная кокосовая мякоть · Молочный шоколад' },
    accentHex: '#0F6B9B',
  },
  {
    id: 'tyomniy-shokolad-72-100',
    name: 'Tyomniy Shokolad 72%',
    brand: 'Noir Atelier',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '100 g',
    packSize: 12,
    retailPrice: 34000,
    wholesalePrice: 27500,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_chocolate_dark_bar_1797951849081.jpg',
    silhouette: 'chocolate',
    origin: { uz: 'Belgiya · Achchiq tyomniy shokolad', ru: 'Бельгия · Тёмный горький шоколад' },
    accentHex: '#3C2600',
  },
  {
    id: 'tyomniy-shokolad-85-100',
    name: 'Tyomniy Shokolad 85% Extra',
    brand: 'Noir Atelier',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '100 g',
    packSize: 12,
    retailPrice: 39000,
    wholesalePrice: 32000,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_tyomniy_chocolate_85_1797952654946.jpg',
    silhouette: 'chocolate',
    origin: { uz: 'Belgiya · Yuqori kakao 85% · Bodomli', ru: 'Бельгия · Высокое какао 85% · С миндалём' },
    accentHex: '#211300',
  },
  {
    id: 'milk-hazelnut-chocolate-100',
    name: 'Sutli Shokolad Fundukli',
    brand: 'Ritter & Co',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '100 g',
    packSize: 12,
    retailPrice: 29000,
    wholesalePrice: 23500,
    wholesaleMinUnits: 12,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_chocolate_milk_hazelnut_1797951849741.jpg',
    silhouette: 'chocolate',
    origin: { uz: 'Germaniya · Butun yong‘oq bilan', ru: 'Германия · С цельным фундуком' },
    accentHex: '#6F4222',
  },
  {
    id: 'truffle-gift-box-240',
    name: 'JAVHARS Sovg‘a Trufel Assorti',
    brand: 'JAVHARS Sweet',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '240 g',
    packSize: 6,
    retailPrice: 89000,
    wholesalePrice: 72000,
    wholesaleMinUnits: 6,
    is21Plus: false,
    featured: true,
    image: '/src/assets/images/prod_chocolate_gift_box_1797951851632.jpg',
    silhouette: 'chocolate',
    origin: { uz: '16 dona praline · Sovg‘a quti', ru: '16 пралине · Подарочная коробка' },
    accentHex: '#041534',
  },
  {
    id: 'lindt-excellence-sea-salt',
    name: 'Lindt Excellence 70%',
    brand: 'Lindt',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '100 g',
    packSize: 10,
    retailPrice: 54000,
    wholesalePrice: 44500,
    wholesaleMinUnits: 10,
    is21Plus: false,
    featured: false,
    silhouette: 'chocolate',
    origin: { uz: 'Shveytsariya · Yupqa plitka', ru: 'Швейцария · Тонкая плитка' },
    accentHex: '#211300',
  },
  {
    id: 'alpen-gold-oreo-95',
    name: 'Alpen Gold Sutli Karamelli',
    brand: 'Alpen Gold',
    category: 'chocolate',
    categoryLabel: { uz: 'Shokoladlar', ru: 'Шоколад' },
    volume: '95 g',
    packSize: 20,
    retailPrice: 16500,
    wholesalePrice: 13200,
    wholesaleMinUnits: 20,
    is21Plus: false,
    featured: false,
    silhouette: 'chocolate',
    origin: { uz: 'O‘zbekiston · Chakana hit', ru: 'Узбекистан · Хит розницы' },
    accentHex: '#835400',
  },

  // 8. Pivo (21+) (4 items)
  {
    id: 'bavaria-malt-lager-05',
    name: 'Bavaria Malt Lager',
    brand: 'Bavaria',
    category: 'beer',
    categoryLabel: { uz: 'Pivo', ru: 'Пиво' },
    volume: '0.5 L',
    packSize: 20,
    retailPrice: 22000,
    wholesalePrice: 17500,
    wholesaleMinUnits: 20,
    is21Plus: true,
    featured: true,
    image: '/src/assets/images/prod_craft_beer_1797951160240.jpg',
    silhouette: 'beer',
    origin: { uz: 'Niderlandiya · Shisha idish', ru: 'Нидерланды · Стеклянная бутылка' },
    accentHex: '#B66F1A',
  },
  {
    id: 'heineken-original-05',
    name: 'Heineken Original Lager',
    brand: 'Heineken',
    category: 'beer',
    categoryLabel: { uz: 'Pivo', ru: 'Пиво' },
    volume: '0.5 L',
    packSize: 24,
    retailPrice: 25000,
    wholesalePrice: 19800,
    wholesaleMinUnits: 24,
    is21Plus: true,
    featured: false,
    silhouette: 'beer',
    origin: { uz: 'Niderlandiya · 5% · Shisha', ru: 'Нидерланды · 5% · Стекло' },
    accentHex: '#1E6F4E',
  },
  {
    id: 'corona-extra-035',
    name: 'Corona Extra Cerveza',
    brand: 'Corona',
    category: 'beer',
    categoryLabel: { uz: 'Pivo', ru: 'Пиво' },
    volume: '0.35 L',
    packSize: 24,
    retailPrice: 28000,
    wholesalePrice: 22500,
    wholesaleMinUnits: 24,
    is21Plus: true,
    featured: false,
    silhouette: 'beer',
    origin: { uz: 'Meksika · Shisha idish', ru: 'Мексика · Стеклянная бутылка' },
    accentHex: '#C88A2B',
  },
  {
    id: 'hoegaarden-white-05',
    name: 'Hoegaarden Wheat White',
    brand: 'Hoegaarden',
    category: 'beer',
    categoryLabel: { uz: 'Pivo', ru: 'Пиво' },
    volume: '0.5 L',
    packSize: 20,
    retailPrice: 29500,
    wholesalePrice: 24000,
    wholesaleMinUnits: 20,
    is21Plus: true,
    featured: false,
    silhouette: 'beer',
    origin: { uz: 'Belgiya · Filtrlanmagan', ru: 'Бельгия · Нефильтрованное' },
    accentHex: '#8C6E3B',
  },

  // 9. Vino (21+) (4 items)
  {
    id: 'saperavi-reserve-2021',
    name: 'Saperavi Reserve 2021',
    brand: 'Bagrationi',
    category: 'wine',
    categoryLabel: { uz: 'Vino', ru: 'Вино' },
    volume: '0.75 L',
    packSize: 6,
    retailPrice: 145000,
    wholesalePrice: 118000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: true,
    image: '/src/assets/images/prod_saperavi_wine_1797951159747.jpg',
    silhouette: 'wine',
    origin: { uz: 'Gruziya · Quruq qizil vino', ru: 'Грузия · Сухое красное вино' },
    accentHex: '#6E1E2B',
  },
  {
    id: 'kindzmarauli-semi-sweet',
    name: 'Kindzmarauli Marani',
    brand: 'Marani',
    category: 'wine',
    categoryLabel: { uz: 'Vino', ru: 'Вино' },
    volume: '0.75 L',
    packSize: 6,
    retailPrice: 135000,
    wholesalePrice: 112000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'wine',
    origin: { uz: 'Gruziya · Yarim shirin qizil', ru: 'Грузия · Полусладкое красное' },
    accentHex: '#591622',
  },
  {
    id: 'prosecco-doc-extra-dry',
    name: 'Zonin Prosecco DOC',
    brand: 'Zonin',
    category: 'wine',
    categoryLabel: { uz: 'Vino', ru: 'Вино' },
    volume: '0.75 L',
    packSize: 6,
    retailPrice: 175000,
    wholesalePrice: 145000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'wine',
    origin: { uz: 'Italiya · Ko‘pikli oq vino', ru: 'Италия · Игристое белое' },
    accentHex: '#355E3B',
  },
  {
    id: 'chateau-uzbekistan-white',
    name: 'Uzumfermer Rkatsiteli Oq',
    brand: 'Uzumfermer',
    category: 'wine',
    categoryLabel: { uz: 'Vino', ru: 'Вино' },
    volume: '0.75 L',
    packSize: 6,
    retailPrice: 98000,
    wholesalePrice: 81000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'wine',
    origin: { uz: 'O‘zbekiston · Quruq oq vino', ru: 'Узбекистан · Сухое белое' },
    accentHex: '#8C7A2F',
  },

  // 10. Boshqa alkogol (21+) (4 items)
  {
    id: 'ararat-vsop-07',
    name: 'Ararat Akhtamar 10 Yil',
    brand: 'Ararat',
    category: 'spirits',
    categoryLabel: { uz: 'Boshqa alkogol', ru: 'Крепкий алкоголь' },
    volume: '0.7 L',
    packSize: 6,
    retailPrice: 420000,
    wholesalePrice: 365000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'spirits',
    origin: { uz: 'Armaniston · 40% · Eman bochkada', ru: 'Армения · 40% · Дубовая бочка' },
    accentHex: '#7A4315',
  },
  {
    id: 'chivas-regal-12-07',
    name: 'Chivas Regal 12 Blended',
    brand: 'Chivas',
    category: 'spirits',
    categoryLabel: { uz: 'Boshqa alkogol', ru: 'Крепкий алкоголь' },
    volume: '0.7 L',
    packSize: 6,
    retailPrice: 495000,
    wholesalePrice: 430000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'spirits',
    origin: { uz: 'Shotlandiya · 40% · Sovg‘a quti', ru: 'Шотландия · 40% · Подарочный тубус' },
    accentHex: '#041534',
  },
  {
    id: 'jameson-irish-whiskey-07',
    name: 'Jameson Irish Whiskey',
    brand: 'Jameson',
    category: 'spirits',
    categoryLabel: { uz: 'Boshqa alkogol', ru: 'Крепкий алкоголь' },
    volume: '0.7 L',
    packSize: 6,
    retailPrice: 345000,
    wholesalePrice: 298000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'spirits',
    origin: { uz: 'Irlandiya · 40% · Uch marta haydalgan', ru: 'Ирландия · 40% · Тройная дистилляция' },
    accentHex: '#1F5134',
  },
  {
    id: 'grey-goose-vodka-07',
    name: 'Grey Goose Premium Vodka',
    brand: 'Grey Goose',
    category: 'spirits',
    categoryLabel: { uz: 'Boshqa alkogol', ru: 'Крепкий алкоголь' },
    volume: '0.7 L',
    packSize: 6,
    retailPrice: 460000,
    wholesalePrice: 398000,
    wholesaleMinUnits: 6,
    is21Plus: true,
    featured: false,
    silhouette: 'spirits',
    origin: { uz: 'Fransiya · 40% · Shisha idish', ru: 'Франция · 40% · Стеклянная бутылка' },
    accentHex: '#233D5E',
  },
];

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      catalog: string;
      delivery: string;
      wholesale: string;
      contact: string;
      openMenu: string;
      closeMenu: string;
    };
    hero: {
      badge: string;
      badgeMobile: string;
      title: string;
      titleMobile: string;
      subtitle: string;
      subtitleMobile: string;
      ctaCatalog: string;
      ctaDelivery: string;
    };
    about: {
      title: string;
      description: string;
      descriptionMobile: string;
      stats: [
        { value: string; label: string; mobileLabel: string },
        { value: string; label: string; mobileLabel: string },
        { value: string; label: string; mobileLabel: string },
      ];
    };
    categories: {
      title: string;
      titleMobile: string;
      subtitle: string;
      viewAll: string;
      allChip: string;
      newLabel: string;
      sectionCount: (count: number) => string;
      openOnly: string;
      backToAll: string;
      mobileCards: { label: string; filter: Exclude<CategoryId, 'all'> }[];
    };
    products: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      retailLabel: string;
      retailShort: string;
      wholesaleLabel: (min: number) => string;
      wholesaleShort: (min: number) => string;
      currency: string;
      packUnit: string;
      inquireBtn: string;
      orderBtn: string;
      emptyTitle: string;
      emptySubtitle: string;
      resetFilter: string;
      resultsCount: (count: number) => string;
    };
    delivery: {
      badge: string;
      title: string;
      subtitle: string;
      tiers: {
        name: string;
        time: string;
        price: string;
        note: string;
      }[];
      freeNote: string;
      callCta: string;
      tgCta: string;
      scheduleLabel: string;
      scheduleValue: string;
      paymentLabel: string;
      paymentValue: string;
    };
    wholesale: {
      badge: string;
      title: string;
      titleMobile: string;
      description: string;
      descriptionMobile: string;
      ctaPrimary: string;
      ctaTelegram: string;
      cardTitle: string;
      rows: { label: string; value: string }[];
    };
    advantages: {
      title: string;
      subtitle: string;
      items: { title: string; description: string; icon: 'verified' | 'payments' | 'ac_unit' | 'support_agent' }[];
    };
    contact: {
      title: string;
      subtitle: string;
      phone: string;
      telegram: string;
      address: string;
      addressShort: string;
      hours: string;
      callBtn: string;
      telegramBtn: string;
    };
    footer: {
      copyright: string;
      legal: string;
      legalMobile: string;
    };
    modal: {
      close: string;
      modeRetail: string;
      modeWholesale: string;
      unitPrice: string;
      packInfo: (count: number) => string;
      quantityLabel: string;
      wholesaleNote: (min: number) => string;
      deliveryMethodLabel: string;
      methodDelivery: string;
      methodPickup: string;
      deliveryFeeLabel: string;
      deliveryFree: string;
      addressLabel: string;
      addressPlaceholder: string;
      totalLabel: string;
      savingsLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      commentLabel: string;
      commentPlaceholder: string;
      ageConfirm: string;
      submitOrder: string;
      submitInquiry: string;
      successTitle: string;
      successDesc: string;
      orderNumber: string;
      sendViaTelegram: string;
      doneBtn: string;
      callDirect: string;
      recentInquiries: string;
      wsTitle: string;
      wsSubtitle: string;
      companyLabel: string;
      companyPlaceholder: string;
      volumeLabel: string;
      volumeOptions: string[];
      catsInterestLabel: string;
      wsSubmit: string;
      wsSuccessTitle: string;
      wsSuccessDesc: string;
      errRequired: string;
      errAge: string;
    };
  }
> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      catalog: 'Katalog',
      delivery: 'Yetkazib berish',
      wholesale: 'Optom savdo',
      contact: 'Aloqa',
      openMenu: 'Menyuni ochish',
      closeMenu: 'Menyuni yopish',
    },
    hero: {
      badge: '21+ · O‘RQ-844-son qonuniga muvofiq katalog',
      badgeMobile: '21+ · O‘RQ-844 qonuniga muvofiq',
      title: 'Ichimliklar, sirniy palochka va shokoladlar katalogi',
      titleMobile: 'Ichimliklar, sirniy palochka va shokoladlar',
      subtitle:
        'Alkogolsiz va alkogolli ichimliklar, dudlangan sirniy palochkalar hamda premium shokoladlar — har bir kategoriya alohida bo‘limlarda. Toshkent bo‘ylab tezkor dostavka.',
      subtitleMobile:
        'Har bir kategoriya alohida katalogda: ichimliklar, sirniy palochka va shokoladlar. Tezkor yetkazib berish.',
      ctaCatalog: 'Kataloglarni ko‘rish',
      ctaDelivery: 'Dostavka xizmati',
    },
    about: {
      title: 'JAVHARS DRINKS haqida',
      description:
        "Biz chakana xaridorlar, restoranlar va savdo nuqtalarini asl ichimliklar, yangi sirniy palochkalar va sifatli shokoladlar bilan ta'minlaymiz. Barcha mahsulotlar akkreditatsiyalangan omborda saqlanadi.",
      descriptionMobile:
        'Ichimliklar, sirniy palochka va shokoladlarning sertifikatlangan katalogi hamda tezkor dostavka.',
      stats: [
        { value: '10', label: 'Alohida katalog bo‘limi', mobileLabel: 'Katalog' },
        { value: '44+', label: 'Ochiq narxli SKU', mobileLabel: 'Mahsulot' },
        { value: '60 daq', label: 'Toshkent bo‘ylab dostavka', mobileLabel: 'Dostavka' },
      ],
    },
    categories: {
      title: 'Alohida katalog bo‘limlari',
      titleMobile: 'Kataloglar',
      subtitle: 'Har bir assortiment alohida bo‘limda — kerakli toifani tanlab to‘liq ko‘ring',
      viewAll: 'Barcha bo‘limlar',
      allChip: 'Barcha kataloglar',
      newLabel: 'Yangi',
      sectionCount: (count) => `${count} ta mahsulot`,
      openOnly: 'Shu katalogni ochish',
      backToAll: 'Barcha kataloglarga qaytish',
      mobileCards: [
        { label: 'Sirniy palochka', filter: 'cheese_sticks' },
        { label: 'Shokoladlar', filter: 'chocolate' },
        { label: 'Alkogolsiz', filter: 'soft' },
        { label: 'Vino va Pivo (21+)', filter: 'wine' },
      ],
    },
    products: {
      title: 'Katalog mahsulotlari',
      subtitle: 'Chakana va optom narxlar har bir mahsulot kartasida alohida ko‘rsatilgan',
      searchPlaceholder: 'Ichimlik, sirniy palochka yoki shokolad qidiring...',
      retailLabel: 'Chakana narx',
      retailShort: 'Chakana',
      wholesaleLabel: (min) => `Optom (${min}+ dona)`,
      wholesaleShort: (min) => `Optom (${min}+)`,
      currency: 'so‘m',
      packUnit: 'dona/qadoq',
      inquireBtn: 'Murojaat yuborish',
      orderBtn: 'Buyurtma berish',
      emptyTitle: 'Mahsulot topilmadi',
      emptySubtitle: 'Boshqa kategoriya yoki qidiruv so‘zini sinab ko‘ring.',
      resetFilter: 'Filtrni tozalash',
      resultsCount: (count) => `${count} ta mahsulot`,
    },
    delivery: {
      badge: 'Dostavka xizmati',
      title: 'Toshkent bo‘ylab tezkor va sovutilgan yetkazib berish',
      subtitle:
        'Ichimliklar, sirniy palochkalar va shokoladlar maxsus harorat nazoratida eshigingizgacha yoki savdo nuqtangizgacha yetkazib beriladi.',
      tiers: [
        {
          name: 'Ekspress dostavka',
          time: '60 – 90 daqiqa',
          price: '35 000 so‘m',
          note: 'Toshkent shahri ichida shoshilinch buyurtmalar uchun',
        },
        {
          name: 'Standart dostavka',
          time: 'Shu kuni / 3–5 soat',
          price: '25 000 so‘m',
          note: '300 000 so‘mdan yuqori buyurtmalarga BEPUL',
        },
        {
          name: 'Optom B2B dostavka',
          time: 'Reja bo‘yicha (kunlik)',
          price: 'Bepul (5+ qadoq)',
          note: 'Do‘kon, kafe va restoranlarga e-faktura bilan',
        },
      ],
      freeNote: '300 000 so‘mdan boshlab Toshkent bo‘ylab standart yetkazib berish bepul.',
      callCta: `Qo‘ng‘iroq: ${PHONE_DISPLAY}`,
      tgCta: 'Telegram orqali buyurtma',
      scheduleLabel: 'Dostavka vaqti',
      scheduleValue: 'Har kuni · 09:00 – 22:00',
      paymentLabel: 'To‘lov usuli',
      paymentValue: 'Naqd / Karta / Click / Payme / Pul o‘tkazish',
    },
    wholesale: {
      badge: 'B2B Optom Hamkorlik',
      title: 'Do‘konlar, restoran va mehmonxonalar uchun maxsus ulgurji shartlar',
      titleMobile: 'Do‘kon va restoranlar uchun ulgurji shartlar',
      description:
        'Minimal partiya 5 qadoqdan boshlanadi. Ichimliklar, sirniy palochkalar va shokoladlar uchun rasmiy shartnoma, hisob-faktura va ombordan tezkor dostavka.',
      descriptionMobile:
        'Minimal partiya 5 qadoqdan. Rasmiy shartnoma, e-faktura va Toshkent bo‘ylab tezkor dostavka.',
      ctaPrimary: 'Hamkorlik arizasi',
      ctaTelegram: 'Telegram: @javhars_optom',
      cardTitle: 'Ulgurji shartlar qisqacha',
      rows: [
        { label: 'Minimal buyurtma', value: '5 qadoq' },
        { label: 'To‘lov shakli', value: 'Pul o‘tkazish / Naqd' },
        { label: 'Hujjatlar', value: 'E-faktura va sertifikat' },
        { label: 'Telefon', value: PHONE_DISPLAY },
      ],
    },
    advantages: {
      title: 'Do‘konning afzalliklari',
      subtitle: 'Nima uchun hamkorlar va xaridorlar JAVHARS DRINKSni tanlashadi',
      items: [
        {
          icon: 'verified',
          title: '100% original mahsulot',
          description: 'Har bir partiya muvofiqlik sertifikati va aksiz nazoratidan o‘tgan.',
        },
        {
          icon: 'payments',
          title: 'Shaffof narx siyosati',
          description: 'Chakana va optom narxlar har bir katalogda oldindan ochiq ko‘rsatiladi.',
        },
        {
          icon: 'ac_unit',
          title: 'Ombor harorati',
          description: 'Shokolad, sirniy palochka va ichimliklar sovuq rejimda saqlanadi.',
        },
        {
          icon: 'support_agent',
          title: 'Tezkor aloqa',
          description: `${PHONE_DISPLAY} yoki Telegram orqali 15 daqiqada javob va dostavka.`,
        },
      ],
    },
    contact: {
      title: "Aloqa ma'lumotlari",
      subtitle: 'Buyurtma, dostavka va optom narxlar bo‘yicha murojaat qiling',
      phone: PHONE_DISPLAY,
      telegram: 'Telegram: @javhars_drinks',
      address: 'Toshkent sh., Chilonzor tumani, Bunyodkor ko‘chasi, 42',
      addressShort: 'Toshkent sh., Bunyodkor ko‘chasi, 42 · 09:00–22:00',
      hours: 'Ish vaqti: Har kuni, 09:00 – 22:00',
      callBtn: 'Qo‘ng‘iroq qilish',
      telegramBtn: 'Telegramdan yozish',
    },
    footer: {
      copyright: '© 2026 JAVHARS DRINKS. Barcha huquqlar himoyalangan.',
      legal:
        'O‘zbekiston Respublikasining O‘RQ-844-son qonuniga muvofiq, 21 yoshga to‘lmagan shaxslarga alkogol mahsulotlari sotilmaydi. Sayt mahsulotlar katalogi va ulgurji hamkorlik murojaatlari uchun mo‘ljallangan.',
      legalMobile: 'O‘RQ-844-son qonuniga muvofiq 21 yoshga to‘lmaganlarga alkogol sotilmaydi.',
    },
    modal: {
      close: 'Yopish',
      modeRetail: 'Chakana',
      modeWholesale: 'Optom',
      unitPrice: '1 dona narxi',
      packInfo: (count) => `1 qadoqda ${count} dona`,
      quantityLabel: 'Miqdor (dona)',
      wholesaleNote: (min) => `Optom narx ${min} donadan boshlab amal qiladi.`,
      deliveryMethodLabel: 'Yetkazib berish usuli',
      methodDelivery: 'Dostavka (Toshkent)',
      methodPickup: 'Olib ketish (Ombor)',
      deliveryFeeLabel: 'Dostavka',
      deliveryFree: 'Bepul',
      addressLabel: 'Yetkazib berish manzili',
      addressPlaceholder: 'Tuman, ko‘cha, uy va xonadon...',
      totalLabel: 'Jami summa',
      savingsLabel: 'Optom tejamkorlik',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Azizbek Karimov',
      phoneLabel: 'Telefon raqami',
      phonePlaceholder: '+998 91 890 60 82',
      commentLabel: 'Izoh (ixtiyoriy)',
      commentPlaceholder: 'Mo‘ljal yoki qo‘shimcha savol...',
      ageConfirm: 'Men 21 yoshga to‘lganligimni tasdiqlayman (O‘RQ-844).',
      submitOrder: 'Buyurtma so‘rovini yuborish',
      submitInquiry: 'Murojaat yuborish',
      successTitle: 'So‘rovingiz qabul qilindi',
      successDesc: `Menejerimiz 15 daqiqa ichida siz bilan bog‘lanadi. Tezkor aloqa: ${PHONE_DISPLAY}`,
      orderNumber: 'So‘rov raqami',
      sendViaTelegram: 'Telegram orqali davom etish',
      doneBtn: 'Katalogga qaytish',
      callDirect: `Qo‘ng‘iroq: ${PHONE_DISPLAY}`,
      recentInquiries: 'Oxirgi so‘rovlar',
      wsTitle: 'Optom hamkorlik arizasi',
      wsSubtitle: 'Do‘kon, restoran va mehmonxonalar uchun maxsus narxlar ro‘yxatini oling.',
      companyLabel: 'Korxona / Muassasa nomi',
      companyPlaceholder: 'Masalan, «Navro‘z» restorani',
      volumeLabel: 'Oylik taxminiy hajm',
      volumeOptions: ['5–20 qadoq', '20–50 qadoq', '50–150 qadoq', '150+ qadoq'],
      catsInterestLabel: 'Qiziqtirgan toifalar',
      wsSubmit: 'Ariza yuborish',
      wsSuccessTitle: 'Hamkorlik arizasi yuborildi',
      wsSuccessDesc: 'B2B menejerimiz sizga ulgurji prayst-list va shartnoma namunalarini yuboradi.',
      errRequired: 'Iltimos, ism va telefon raqamingizni kiriting.',
      errAge: 'Alkogol toifasidagi murojaat uchun 21+ tasdig‘i majburiy.',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      catalog: 'Каталог',
      delivery: 'Доставка',
      wholesale: 'Оптовикам',
      contact: 'Контакты',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      badge: '21+ · Каталог согласно закону ЗРУ-844',
      badgeMobile: '21+ · Согласно закону ЗРУ-844',
      title: 'Каталог напитков, сырных палочек и шоколада',
      titleMobile: 'Напитки, сырные палочки и шоколад',
      subtitle:
        'Безалкогольные и алкогольные напитки, копчёные сырные палочки и премиальный шоколад — каждая категория в отдельном разделе. Быстрая доставка по Ташкенту.',
      subtitleMobile:
        'Каждая категория в отдельном каталоге: напитки, сырные палочки и шоколад. Быстрая доставка.',
      ctaCatalog: 'Открыть каталоги',
      ctaDelivery: 'Служба доставки',
    },
    about: {
      title: 'О компании JAVHARS DRINKS',
      description:
        'Мы поставляем оригинальные напитки, свежие сырные палочки и качественный шоколад для розничных покупателей, ресторанов и магазинов. Вся продукция хранится на аккредитованном складе.',
      descriptionMobile:
        'Сертифицированный каталог напитков, сырных палочек и шоколада с быстрой доставкой.',
      stats: [
        { value: '10', label: 'Отдельных каталогов', mobileLabel: 'Каталоги' },
        { value: '44+', label: 'SKU с открытыми ценами', mobileLabel: 'Товаров' },
        { value: '60 мин', label: 'Доставка по Ташкенту', mobileLabel: 'Доставка' },
      ],
    },
    categories: {
      title: 'Отдельные разделы каталога',
      titleMobile: 'Каталоги',
      subtitle: 'Каждый ассортимент вынесен отдельно — выберите категорию или листайте разделы',
      viewAll: 'Все разделы',
      allChip: 'Все каталоги',
      newLabel: 'Новое',
      sectionCount: (count) => `${count} товаров`,
      openOnly: 'Открыть отдельно',
      backToAll: 'Вернуться ко всем каталогам',
      mobileCards: [
        { label: 'Сырные палочки', filter: 'cheese_sticks' },
        { label: 'Шоколад', filter: 'chocolate' },
        { label: 'Безалкогольные', filter: 'soft' },
        { label: 'Вино и пиво (21+)', filter: 'wine' },
      ],
    },
    products: {
      title: 'Товары каталога',
      subtitle: 'Розничные и оптовые цены указаны отдельно на каждой карточке товара',
      searchPlaceholder: 'Поиск напитков, сырных палочек или шоколада...',
      retailLabel: 'Розничная цена',
      retailShort: 'Розница',
      wholesaleLabel: (min) => `Опт (от ${min} шт)`,
      wholesaleShort: (min) => `Опт (${min}+)`,
      currency: 'сум',
      packUnit: 'шт/упак',
      inquireBtn: 'Отправить запрос',
      orderBtn: 'Оформить заказ',
      emptyTitle: 'Товары не найдены',
      emptySubtitle: 'Попробуйте выбрать другую категорию или изменить запрос.',
      resetFilter: 'Сбросить фильтр',
      resultsCount: (count) => `${count} товаров`,
    },
    delivery: {
      badge: 'Служба доставки',
      title: 'Быстрая и охлаждённая доставка по Ташкенту',
      subtitle:
        'Напитки, сырные палочки и шоколад доставляются с соблюдением температурного режима прямо до двери или торговой точки.',
      tiers: [
        {
          name: 'Экспресс доставка',
          time: '60 – 90 минут',
          price: '35 000 сум',
          note: 'Для срочных заказов по городу Ташкент',
        },
        {
          name: 'Стандартная доставка',
          time: 'В день заказа / 3–5 ч',
          price: '25 000 сум',
          note: 'БЕСПЛАТНО при заказе от 300 000 сум',
        },
        {
          name: 'Оптовая B2B доставка',
          time: 'По графику (ежедневно)',
          price: 'Бесплатно (5+ упак.)',
          note: 'Для магазинов, кафе и ресторанов с э-фактурой',
        },
      ],
      freeNote: 'При заказе от 300 000 сум стандартная доставка по Ташкенту бесплатна.',
      callCta: `Позвонить: ${PHONE_DISPLAY}`,
      tgCta: 'Заказать в Telegram',
      scheduleLabel: 'График доставки',
      scheduleValue: 'Ежедневно · 09:00 – 22:00',
      paymentLabel: 'Способы оплаты',
      paymentValue: 'Наличные / Карта / Click / Payme / Перечисление',
    },
    wholesale: {
      badge: 'B2B Оптовое сотрудничество',
      title: 'Специальные оптовые условия для магазинов, ресторанов и отелей',
      titleMobile: 'Оптовые условия для магазинов и ресторанов',
      description:
        'Минимальная партия от 5 упаковок. Официальный договор на напитки, сырные палочки и шоколад, э-фактура и быстрая доставка со склада по Ташкенту.',
      descriptionMobile:
        'Минимальная партия от 5 упаковок. Договор, э-фактура и быстрая доставка по Ташкенту.',
      ctaPrimary: 'Заявка на сотрудничество',
      ctaTelegram: 'Telegram: @javhars_optom',
      cardTitle: 'Кратко об условиях',
      rows: [
        { label: 'Минимальный заказ', value: '5 упаковок' },
        { label: 'Форма оплаты', value: 'Перечисление / Наличные' },
        { label: 'Документы', value: 'Э-фактура и сертификаты' },
        { label: 'Телефон', value: PHONE_DISPLAY },
      ],
    },
    advantages: {
      title: 'Преимущества магазина',
      subtitle: 'Почему партнёры и покупатели выбирают JAVHARS DRINKS',
      items: [
        {
          icon: 'verified',
          title: '100% оригинальная продукция',
          description: 'Каждая партия проходит сертификацию соответствия и акцизный контроль.',
        },
        {
          icon: 'payments',
          title: 'Прозрачное ценообразование',
          description: 'Розничные и оптовые цены открыто указаны в каждом разделе заранее.',
        },
        {
          icon: 'ac_unit',
          title: 'Температурный режим',
          description: 'Шоколад, сырные палочки и напитки хранятся в охлаждённом складе.',
        },
        {
          icon: 'support_agent',
          title: 'Быстрая связь',
          description: `Ответ и доставка за 15 минут по номеру ${PHONE_DISPLAY} или в Telegram.`,
        },
      ],
    },
    contact: {
      title: 'Контактная информация',
      subtitle: 'Свяжитесь с нами по заказам, доставке и оптовым прайсам',
      phone: PHONE_DISPLAY,
      telegram: 'Telegram: @javhars_drinks',
      address: 'г. Ташкент, Чиланзарский район, ул. Бунёдкор, 42',
      addressShort: 'г. Ташкент, ул. Бунёдкор, 42 · 09:00–22:00',
      hours: 'Режим работы: Ежедневно, 09:00 – 22:00',
      callBtn: 'Позвонить',
      telegramBtn: 'Написать в Telegram',
    },
    footer: {
      copyright: '© 2026 JAVHARS DRINKS. Все права защищены.',
      legal:
        'В соответствии с Законом Республики Узбекистан ЗРУ-844 продажа алкогольной продукции лицам младше 21 года запрещена. Сайт предназначен для ознакомления с каталогом и заявок на оптовое сотрудничество.',
      legalMobile: 'Согласно закону ЗРУ-844 продажа алкоголя лицам до 21 года запрещена.',
    },
    modal: {
      close: 'Закрыть',
      modeRetail: 'Розница',
      modeWholesale: 'Опт',
      unitPrice: 'Цена за 1 шт',
      packInfo: (count) => `В упаковке ${count} шт`,
      quantityLabel: 'Количество (шт)',
      wholesaleNote: (min) => `Оптовая цена действует при заказе от ${min} шт.`,
      deliveryMethodLabel: 'Способ получения',
      methodDelivery: 'Доставка (Ташкент)',
      methodPickup: 'Самовывоз (Склад)',
      deliveryFeeLabel: 'Доставка',
      deliveryFree: 'Бесплатно',
      addressLabel: 'Адрес доставки',
      addressPlaceholder: 'Район, улица, дом и квартира...',
      totalLabel: 'Итоговая сумма',
      savingsLabel: 'Экономия на опте',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Алексей Петров',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 91 890 60 82',
      commentLabel: 'Комментарий (необязательно)',
      commentPlaceholder: 'Ориентир или уточняющий вопрос...',
      ageConfirm: 'Я подтверждаю, что мне исполнился 21 год (ЗРУ-844).',
      submitOrder: 'Отправить заявку на заказ',
      submitInquiry: 'Отправить запрос',
      successTitle: 'Ваш запрос принят',
      successDesc: `Менеджер свяжется с вами в течение 15 минут. Телефон: ${PHONE_DISPLAY}`,
      orderNumber: 'Номер заявки',
      sendViaTelegram: 'Продолжить в Telegram',
      doneBtn: 'Вернуться в каталог',
      callDirect: `Позвонить: ${PHONE_DISPLAY}`,
      recentInquiries: 'Недавние запросы',
      wsTitle: 'Заявка на оптовое сотрудничество',
      wsSubtitle: 'Получите специальный прайс-лист для магазинов, ресторанов и отелей.',
      companyLabel: 'Название компании / заведения',
      companyPlaceholder: 'Например, ресторан «Навруз»',
      volumeLabel: 'Ожидаемый объём в месяц',
      volumeOptions: ['5–20 упак.', '20–50 упак.', '50–150 упак.', '150+ упак.'],
      catsInterestLabel: 'Интересующие категории',
      wsSubmit: 'Отправить заявку',
      wsSuccessTitle: 'Заявка отправлена',
      wsSuccessDesc: 'B2B-менеджер пришлёт вам оптовый прайс-лист и образец договора.',
      errRequired: 'Пожалуйста, укажите имя и номер телефона.',
      errAge: 'Для запроса алкогольной категории необходимо подтверждение 21+.',
    },
  },
};

export function formatUzs(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
