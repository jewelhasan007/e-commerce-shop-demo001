export type Category =
  | 'All Pieces'
  | 'Outerwear'
  | 'Tailoring'
  | 'Knitwear'
  | 'Leather Goods';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface SizeMeasurement {
  size: string;
  chestCm: string;
  shoulderCm: string;
  lengthCm: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<Category, 'All Pieces'>;
  priceEur: number;
  image: string;
  imageAlt: string;
  millOrigin: string;
  fabricComposition: string;
  fabricWeight: string;
  availability: 'In Stock' | 'Limited Run';
  description: string;
  careNote: string;
  sizes: string[];
  colors: ProductColor[];
  measurements: SizeMeasurement[];
}

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  title: string;
  subtitle: string;
  notes: string;
  image: string;
  imageAlt: string;
  featuredProductIds: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: string;
  priceEur: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  postalCode: string;
  paymentMethod: 'Card' | 'Cash on Delivery';
  giftPackaging: boolean;
  giftNote?: string;
  totalEur: number;
  itemCount: number;
  createdAt: string;
}
