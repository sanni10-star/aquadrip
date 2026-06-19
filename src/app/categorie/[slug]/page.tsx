import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CategoryView } from "@/components/category/CategoryView";
import {
  getCategoryBySlug,
  getProductsByCategorySlug,
  getSubcategories,
  getSiblingCategories,
  getCategoryAncestors,
  getBrandFacets,
  getPrimaryBrandSlug,
} from "@/lib/products";
import { siteConfig } from "@/config/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Catégorie introuvable" };
  return {
    title: category.name,
    description: `Découvrez notre sélection ${category.name} chez ${siteConfig.name}.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) notFound();

  const products = getProductsByCategorySlug(slug);
  const productsWithBrand = products.map((p) => ({ ...p, brand: getPrimaryBrandSlug(p) }));
  const subcategories = getSubcategories(slug);
  const ancestors = getCategoryAncestors(slug);
  const brandFacets = getBrandFacets(products);

  // Bloc "Catégories" de la sidebar : sous-catégories si elles existent, sinon catégories sœurs
  const siblings = getSiblingCategories(slug);
  const sidebarCategories = subcategories.length > 0 ? subcategories : siblings;
  const sidebarCategoriesTitle = subcategories.length > 0 ? "Sous-catégories" : "Catégories";

  const seoText = `Retrouvez chez ${siteConfig.name} notre sélection complète de ${category.name.toLowerCase()}. Chaque produit est choisi pour sa qualité, sa durabilité et son design, adapté aussi bien aux particuliers qu'aux professionnels. Utilisez les filtres par marque et le tri pour trouver rapidement l'article qui correspond à votre projet de salle de bain, plomberie ou chauffage.`;

  return (
    <CategoryView
      category={category}
      ancestors={ancestors}
      subcategories={subcategories}
      sidebarCategories={sidebarCategories}
      sidebarCategoriesTitle={sidebarCategoriesTitle}
      products={productsWithBrand}
      brandFacets={brandFacets}
      seoText={seoText}
    />
  );
}
