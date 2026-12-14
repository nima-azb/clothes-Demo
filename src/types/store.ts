export interface ProductColor {
  value: string;
  label: string;
  hex: string;
}

export interface ProductSizeGuideRow {
  size: string;
  chest?: string;
  waist?: string;
  length?: string;
  footLength?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  imageSrc: string;
  gallery: string[];
  description: string;
  material: string;
  fit: string;
  highlights: string[];
  careInstructions: string[];
  deliveryNote: string;
  sizeGuide?: ProductSizeGuideRow[];
  isNew?: boolean;
  isSale?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  stock: number;
  colors: ProductColor[];
  sizes: string[];
}

export interface Category {
  slug: string;
  title: string;
  imageSrc: string;
  productCount: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  quote: string;
  productTitle: string;
  productSlug: string;
  rating: number;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  imageSrc: string;
  price: number;
  colorLabel: string;
  size: string;
  quantity: number;
}
