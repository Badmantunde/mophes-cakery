export type CategoryId = "all" | "cakes" | "pastries" | "drinks" | "more";

export interface ProductOption {
  name: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  number: string;
  shortDescription: string;
  description: string;
  price: string;
  priceValue: number;
  image: string;
  gallery: string[];
  featured?: boolean;
  aspectRatio?: "4/5" | "1/1" | "2/3" | "16/9";
  tags: string[];
  ingredients?: string[];
  allergens?: string[];
  sizes?: string[];
  leadTime?: string;
  bakerNote?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: number;
}
