export type Language = 'uz' | 'ru';

export type CategoryId =
  | 'all'
  | 'soft'
  | 'carbonated'
  | 'juices'
  | 'energy'
  | 'water'
  | 'cheese_sticks'
  | 'chocolate'
  | 'beer'
  | 'wine'
  | 'spirits';

export interface LocalizedText {
  uz: string;
  ru: string;
}

export interface CategoryItem {
  id: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  shortName: LocalizedText;
  meta: LocalizedText;
  description: LocalizedText;
  icon:
    | 'local_drink'
    | 'bubble_chart'
    | 'nutrition'
    | 'bolt'
    | 'water_drop'
    | 'cheese'
    | 'chocolate'
    | 'sports_bar'
    | 'wine_bar'
    | 'liquor';
  is21Plus: boolean;
  isNew?: boolean;
  showOnMobileQuickGrid?: boolean;
}

export type BottleSilhouette =
  | 'wine'
  | 'water'
  | 'can'
  | 'juice'
  | 'beer'
  | 'cola'
  | 'spirits'
  | 'cheese'
  | 'chocolate';

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: LocalizedText;
  volume: string;
  packSize: number;
  retailPrice: number;
  wholesalePrice: number;
  wholesaleMinUnits: number;
  is21Plus: boolean;
  featured: boolean;
  image?: string;
  silhouette: BottleSilhouette;
  origin: LocalizedText;
  accentHex: string;
}

export interface SubmittedInquiry {
  id: string;
  type: 'product' | 'wholesale';
  createdAt: string;
  productName?: string;
  mode?: 'retail' | 'wholesale';
  quantity?: number;
  deliveryMethod?: 'delivery' | 'pickup';
  deliveryFee?: number;
  address?: string;
  totalAmount?: number;
  name: string;
  phone: string;
  company?: string;
}
