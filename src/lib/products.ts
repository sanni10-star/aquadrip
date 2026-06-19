import type { Product, Category, Brand, BrandFacet } from "@/types";
import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";
import brandsData from "@/data/brands.json";

const products = productsData as Product[];
const categories = categoriesData as Category[];
const brandsList = brandsData as Brand[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}

/** Renvoie le slug de la catégorie + tous les slugs de ses descendants (récursif). */
export function getDescendantSlugs(slug: string): string[] {
  const root = categories.find((c) => c.slug === slug);
  if (!root) return [slug];
  const result = new Set<string>([slug]);
  const stack = [root.id];
  while (stack.length) {
    const parentId = stack.pop()!;
    for (const c of categories) {
      if (c.parent === parentId && !result.has(c.slug)) {
        result.add(c.slug);
        stack.push(c.id);
      }
    }
  }
  return [...result];
}

export function getProductsByCategorySlug(slug: string, limit?: number): Product[] {
  const slugs = new Set(getDescendantSlugs(slug));
  const list = products.filter((p) => p.categories.some((c) => slugs.has(c.slug)));
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

/** Sous-catégories directes (enfants) d'une catégorie, qui contiennent au moins un produit. */
export function getSubcategories(slug: string): Category[] {
  const parent = categories.find((c) => c.slug === slug);
  if (!parent) return [];
  return categories
    .filter((c) => c.parent === parent.id)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

/** Catégories sœurs (même parent), en excluant la catégorie courante. */
export function getSiblingCategories(slug: string): Category[] {
  const current = categories.find((c) => c.slug === slug);
  if (!current) return [];
  return categories
    .filter((c) => c.parent === current.parent && c.slug !== slug)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

/** Chaîne d'ancêtres (du plus haut au parent direct) pour le fil d'Ariane. */
export function getCategoryAncestors(slug: string): Category[] {
  const chain: Category[] = [];
  let current = categories.find((c) => c.slug === slug);
  while (current && current.parent) {
    const parent = categories.find((c) => c.id === current!.parent);
    if (!parent) break;
    chain.unshift(parent);
    current = parent;
  }
  return chain;
}

const brandLogoBySlug = new Map(brandsList.map((b) => [b.slug, b.image]));

/** Slug de la marque principale d'un produit (le premier de sa liste). */
export function getPrimaryBrandSlug(product: Product): string | null {
  return product.brands?.[0]?.slug ?? null;
}

/** Facettes marques (avec logo + compteur) pour une liste de produits. */
export function getBrandFacets(list: Product[]): BrandFacet[] {
  const map = new Map<string, BrandFacet>();
  for (const p of list) {
    for (const b of p.brands || []) {
      const existing = map.get(b.slug);
      if (existing) existing.count += 1;
      else
        map.set(b.slug, {
          slug: b.slug,
          name: b.name,
          image: brandLogoBySlug.get(b.slug) || "",
          count: 1,
        });
    }
  }
  return [...map.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr")
  );
}

export function getAllBrands(): Brand[] {
  return brandsList;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function searchProducts(query: string, limit = 20): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categories.some((c) => c.name.toLowerCase().includes(q))
    )
    .slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const catSlugs = product.categories.map((c) => c.slug);
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.categories.some((c) => catSlugs.includes(c.slug))
    )
    .slice(0, limit);
}

/** Suggestions complémentaires pour le panier (hors articles déjà sélectionnés). */
export function getUpsellProductsForCart(cartIds: number[], limit = 8): Product[] {
  const exclude = new Set(cartIds);
  const catSlugs = new Set<string>();

  for (const id of cartIds) {
    const p = products.find((x) => x.id === id);
    p?.categories.forEach((c) => catSlugs.add(c.slug));
  }

  const pool =
    catSlugs.size > 0
      ? products.filter(
          (p) =>
            !exclude.has(p.id) &&
            p.categories.some((c) => catSlugs.has(c.slug))
        )
      : products.filter((p) => !exclude.has(p.id));

  return pool.slice(0, limit);
}

export { products, categories };
