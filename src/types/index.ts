export interface Category {
  id: number;
  name: string;
  slug: string;
  parent: number;
  image: string;
  count: number;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
}

export interface ProductBrand {
  id: number;
  name: string;
  slug: string;
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  image: string;
  count: number;
  permalink: string;
}

export interface BrandFacet {
  slug: string;
  name: string;
  image: string;
  count: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  description: string;
  image: string;
  images: string[];
  categories: ProductCategory[];
  brands: ProductBrand[];
  isNew: boolean;
  onSale: boolean;
  rating: number;
  reviewCount: number;
  type: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export interface CartItem {
  id: number;
  slug: string;
  name: string;
  sku: string;
  image: string;
  quantity: number;
}
