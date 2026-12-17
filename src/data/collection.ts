import { LookbookEntry, Product } from '../types/fashion';

export const HERO_CAMPAIGN_IMAGE =
  '/src/assets/images/hero_camel_overcoat_1797490167096.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'camel-cashmere-overcoat',
    sku: 'MR-AW26-01',
    name: 'Brushed Camel Cashmere Overcoat',
    category: 'Outerwear',
    priceEur: 1890,
    image: '/src/assets/images/hero_camel_overcoat_1797490167096.jpg',
    imageAlt:
      'Brushed camel cashmere double-breasted overcoat tailored in a Parisian limestone gallery',
    millOrigin: 'Biella, Italy',
    fabricComposition: '100% Brushed Inner-Mongolian Cashmere',
    fabricWeight: '580 gsm',
    availability: 'Limited Run',
    description:
      'Cut with an architectural dropped shoulder and wide peak lapels, this double-breasted overcoat is hand-finished with horn buttons and a full Bemberg cupro lining for fluid movement.',
    careNote: 'Specialist dry clean only. Store on a wide cedar coat hanger.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Warm Camel', hex: '#B48D64' },
      { name: 'Obsidian', hex: '#1B1B1A' },
    ],
    measurements: [
      { size: 'XS', chestCm: '108', shoulderCm: '46', lengthCm: '116' },
      { size: 'S', chestCm: '112', shoulderCm: '48', lengthCm: '118' },
      { size: 'M', chestCm: '116', shoulderCm: '50', lengthCm: '120' },
      { size: 'L', chestCm: '122', shoulderCm: '52', lengthCm: '122' },
    ],
  },
  {
    id: 'charcoal-wool-trench',
    sku: 'MR-AW26-02',
    name: 'Double-Faced Virgin Wool Trench',
    category: 'Outerwear',
    priceEur: 1480,
    image: '/src/assets/images/product_wool_trench_1797490164832.jpg',
    imageAlt:
      'Charcoal double-faced virgin wool trench coat with storm flap and waist belt',
    millOrigin: 'Ichinomiya, Japan',
    fabricComposition: '100% Super 140s Double-Faced Virgin Wool',
    fabricWeight: '540 gsm',
    availability: 'In Stock',
    description:
      'Constructed using split-seam hand stitching with zero synthetic interlining, our storm-belted trench balances crisp military proportions with effortless weightless drape.',
    careNote: 'Gentle steam press and dry clean between seasons.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Deep Charcoal', hex: '#373738' },
      { name: 'Slate Ash', hex: '#63666A' },
    ],
    measurements: [
      { size: 'XS', chestCm: '110', shoulderCm: '45', lengthCm: '118' },
      { size: 'S', chestCm: '114', shoulderCm: '47', lengthCm: '120' },
      { size: 'M', chestCm: '118', shoulderCm: '49', lengthCm: '122' },
      { size: 'L', chestCm: '124', shoulderCm: '51', lengthCm: '124' },
    ],
  },
  {
    id: 'ivory-silk-blazer',
    sku: 'MR-AW26-03',
    name: 'Raw Silk Single-Breasted Blazer',
    category: 'Tailoring',
    priceEur: 1120,
    image: '/src/assets/images/product_silk_blazer_1797490167173.jpg',
    imageAlt:
      'Ivory raw tussah silk single-breasted tailored blazer draped over travertine stone',
    millOrigin: 'Como, Italy',
    fabricComposition: '82% Raw Tussah Silk, 18% Belgian Linen',
    fabricWeight: '340 gsm',
    availability: 'In Stock',
    description:
      'Unstructured single-breasted jacket woven from slubbed raw tussah silk and unbleached flax. Features natural corozo nut buttons, patch pockets, and hand-basted canvas chest support.',
    careNote: 'Dry clean with hydrocarbon solvent. Avoid direct heat.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Raw Ivory', hex: '#EAE5D9' },
      { name: 'Limestone', hex: '#D4CFC3' },
    ],
    measurements: [
      { size: 'XS', chestCm: '98', shoulderCm: '43', lengthCm: '72' },
      { size: 'S', chestCm: '102', shoulderCm: '45', lengthCm: '74' },
      { size: 'M', chestCm: '106', shoulderCm: '47', lengthCm: '76' },
      { size: 'L', chestCm: '112', shoulderCm: '49', lengthCm: '78' },
    ],
  },
  {
    id: 'espresso-cashmere-knit',
    sku: 'MR-AW26-04',
    name: 'Heavy Ribbed Cashmere Turtleneck',
    category: 'Knitwear',
    priceEur: 690,
    image: '/src/assets/images/product_cashmere_knit_1797490167863.jpg',
    imageAlt:
      'Heavyweight ribbed espresso brown cashmere turtleneck sweater on pale limestone',
    millOrigin: 'Hawick, Scotland',
    fabricComposition: '100% 6-Ply Combed Cashmere',
    fabricWeight: '620 g garment',
    availability: 'In Stock',
    description:
      'Knitted on vintage 5-gauge frames in the Scottish Borders and washed in soft spring water for bloom. Designed with saddle shoulders and a structured double-turn collar.',
    careNote: 'Hand wash cold with wool detergent; dry flat on towel.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Dark Espresso', hex: '#3A2B24' },
      { name: 'Oatmeal', hex: '#CFC7B8' },
    ],
    measurements: [
      { size: 'XS', chestCm: '100', shoulderCm: '42', lengthCm: '62' },
      { size: 'S', chestCm: '104', shoulderCm: '44', lengthCm: '64' },
      { size: 'M', chestCm: '108', shoulderCm: '46', lengthCm: '66' },
      { size: 'L', chestCm: '114', shoulderCm: '48', lengthCm: '68' },
    ],
  },
  {
    id: 'slate-pleated-trousers',
    sku: 'MR-AW26-05',
    name: 'Double-Pleated Wide Wool Trousers',
    category: 'Tailoring',
    priceEur: 580,
    image: '/src/assets/images/product_pleated_trousers_1797490167939.jpg',
    imageAlt:
      'Slate grey virgin wool double-pleated wide-leg tailored trousers laid flat',
    millOrigin: 'Biella, Italy',
    fabricComposition: '100% High-Twist Worsted Virgin Wool',
    fabricWeight: '310 gsm',
    availability: 'In Stock',
    description:
      'High-waisted silhouette anchored by deep forward double pleats, an extended tab waistband with genuine horn buttoning, and a clean full-length break.',
    careNote: 'Dry clean only. Complimentary blind-stitch hemming included.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Slate Grey', hex: '#5D6267' },
      { name: 'Ink Black', hex: '#18181A' },
    ],
    measurements: [
      { size: 'XS', chestCm: '70 (Waist)', shoulderCm: '32 (Rise)', lengthCm: '104' },
      { size: 'S', chestCm: '75 (Waist)', shoulderCm: '33 (Rise)', lengthCm: '106' },
      { size: 'M', chestCm: '80 (Waist)', shoulderCm: '34 (Rise)', lengthCm: '108' },
      { size: 'L', chestCm: '86 (Waist)', shoulderCm: '35 (Rise)', lengthCm: '110' },
    ],
  },
  {
    id: 'obsidian-calfskin-tote',
    sku: 'MR-AW26-06',
    name: 'Architectural Box-Calfskin Tote',
    category: 'Leather Goods',
    priceEur: 1350,
    image: '/src/assets/images/product_calfskin_tote_1797490168657.jpg',
    imageAlt:
      'Black box-calfskin structured architectural leather tote bag with palladium clasp',
    millOrigin: 'Ubrique, Spain',
    fabricComposition: 'Full-Grain French Box-Calfskin, Suede Lining',
    fabricWeight: '940 g',
    availability: 'Limited Run',
    description:
      'Hand-edge-painted structural day tote crafted from vegetable-tanned French box-calfskin. Finished with a custom brushed palladium lock closure and interior zipped folio pocket.',
    careNote: 'Condition sparingly with neutral wax; store in linen dust bag.',
    sizes: ['One Size'],
    colors: [
      { name: 'Obsidian Black', hex: '#151515' },
      { name: 'Warm Saddle', hex: '#6E4F3A' },
    ],
    measurements: [
      { size: 'One Size', chestCm: '38 Width', shoulderCm: '14 Depth', lengthCm: '29 Height' },
    ],
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'look-01',
    lookNumber: 'Look 01',
    title: 'Rue Saint-Honoré Gallery Silhouette',
    subtitle: 'Brushed Cashmere & Sculptural Leather',
    notes:
      'Layered proportions built around a full-length brushed camel overcoat worn open over clean tailored drapery and structured box-calfskin.',
    image: '/src/assets/images/hero_camel_overcoat_1797490167096.jpg',
    imageAlt: 'Look 01 featuring brushed camel cashmere overcoat in Parisian gallery',
    featuredProductIds: ['camel-cashmere-overcoat', 'obsidian-calfskin-tote'],
  },
  {
    id: 'look-02',
    lookNumber: 'Look 02',
    title: 'Monochrome Tailored Drape',
    subtitle: 'Raw Tussah Silk & High-Twist Wool',
    notes:
      'Contrast between textured unbleached Como raw silk and crisp Biella worsted wool pleats—engineered to hold form from morning studio meetings through evening.',
    image: '/src/assets/images/product_silk_blazer_1797490167173.jpg',
    imageAlt: 'Look 02 featuring ivory raw silk blazer on travertine plinth',
    featuredProductIds: ['ivory-silk-blazer', 'slate-pleated-trousers'],
  },
  {
    id: 'look-03',
    lookNumber: 'Look 03',
    title: 'Highland Weight & Storm Wool',
    subtitle: '6-Ply Cashmere & Double-Faced Trench',
    notes:
      'Dense 5-gauge Scottish rib knitwear paired beneath unlined Ichinomiya double-faced wool—warmth without bulk.',
    image: '/src/assets/images/product_wool_trench_1797490164832.jpg',
    imageAlt: 'Look 03 featuring charcoal double-faced wool trench coat',
    featuredProductIds: ['charcoal-wool-trench', 'espresso-cashmere-knit'],
  },
];
