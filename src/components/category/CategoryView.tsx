"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LayoutGrid, List, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product, Category, BrandFacet } from "@/types";

type ProductWithBrand = Product & { brand: string | null };

interface CategoryViewProps {
  category: Category;
  ancestors: Category[];
  subcategories: Category[];
  sidebarCategories: Category[];
  sidebarCategoriesTitle: string;
  products: ProductWithBrand[];
  brandFacets: BrandFacet[];
  seoText?: string;
}

type SortKey = "recent" | "name-asc" | "name-desc" | "nouveautes";

const sortLabels: Record<SortKey, string> = {
  recent: "Tri du plus récent au plus ancien",
  nouveautes: "Nouveautés d'abord",
  "name-asc": "Nom : A → Z",
  "name-desc": "Nom : Z → A",
};

const perPageOptions = [9, 12, 18, 24];

export function CategoryView({
  category,
  ancestors,
  subcategories,
  sidebarCategories,
  sidebarCategoriesTitle,
  products,
  brandFacets,
  seoText,
}: CategoryViewProps) {
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<SortKey>("recent");
  const [perPage, setPerPage] = useState(12);
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [brandQuery, setBrandQuery] = useState("");

  const toggleBrand = (brandSlug: string) => {
    setSelectedBrands((prev) => {
      const next = new Set(prev);
      if (next.has(brandSlug)) next.delete(brandSlug);
      else next.add(brandSlug);
      return next;
    });
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = products;
    if (selectedBrands.size > 0) {
      list = list.filter((p) => p.brand && selectedBrands.has(p.brand));
    }
    const sorted = [...list];
    switch (sort) {
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "fr"));
        break;
      case "name-desc":
        sorted.sort((a, b) => b.name.localeCompare(a.name, "fr"));
        break;
      case "nouveautes":
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
        break;
      default:
        sorted.sort((a, b) => b.id - a.id);
    }
    return sorted;
  }, [products, selectedBrands, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);
  const showingFrom = filtered.length === 0 ? 0 : start + 1;
  const showingTo = Math.min(start + perPage, filtered.length);

  const filteredBrands = brandFacets.filter((b) =>
    b.name.toLowerCase().includes(brandQuery.toLowerCase())
  );

  return (
    <div className="py-8">
      <div className="container-site">
        {/* Fil d'Ariane */}
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-gray-500">
          <Link href="/" className="hover:text-[var(--primary)]">Accueil</Link>
          {ancestors.map((a) => (
            <span key={a.id} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href={`/categorie/${a.slug}`} className="hover:text-[var(--primary)]">
                {a.name}
              </Link>
            </span>
          ))}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-gray-800">{category.name}</span>
        </nav>

        <h1 className="mb-6 text-2xl font-bold text-[var(--dark)] md:text-3xl">{category.name}</h1>

        {/* Cercles sous-catégories */}
        {subcategories.length > 0 && (
          <div className="mb-8 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {subcategories.map((sub) => (
              <Link
                key={sub.id}
                href={`/categorie/${sub.slug}`}
                className="group flex flex-col items-center gap-2 text-center"
              >
                <div className="category-circle relative h-[88px] w-[88px] lg:h-24 lg:w-24">
                  {sub.image ? (
                    <Image
                      src={sub.image}
                      alt={sub.name}
                      fill
                      quality={90}
                      className="object-cover transition duration-300 group-hover:scale-105"
                      sizes="96px"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-2xl text-gray-300">🛁</div>
                  )}
                </div>
                <span className="text-xs font-medium text-gray-700 group-hover:text-[var(--primary)]">
                  {sub.name}
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 space-y-5 lg:w-[260px]">
            {/* Bloc Catégories */}
            {sidebarCategories.length > 0 && (
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-[var(--dark)]">{sidebarCategoriesTitle}</h3>
                <ul className="space-y-1">
                  {sidebarCategories.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/categorie/${c.slug}`}
                        className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-sm transition hover:bg-[var(--light)] hover:text-[var(--primary)] ${
                          c.slug === category.slug ? "font-semibold text-[var(--primary)]" : "text-gray-700"
                        }`}
                      >
                        <span>{c.name}</span>
                        {c.count > 0 && <span className="text-xs text-gray-400">{c.count}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Bloc Marques */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <h3 className="mb-3 text-sm font-bold text-[var(--dark)]">Par marque</h3>
              {brandFacets.length > 6 && (
                <input
                  type="text"
                  value={brandQuery}
                  onChange={(e) => setBrandQuery(e.target.value)}
                  placeholder="Trouver une marque"
                  className="mb-3 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[var(--primary)] focus:outline-none"
                />
              )}
              {brandFacets.length === 0 ? (
                <p className="text-xs text-gray-400">Aucune marque disponible.</p>
              ) : (
                <ul className="max-h-[420px] space-y-0.5 overflow-y-auto pr-1">
                  {filteredBrands.map(({ slug, name, image, count }) => {
                    const active = selectedBrands.has(slug);
                    return (
                      <li key={slug}>
                        <button
                          onClick={() => toggleBrand(slug)}
                          className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition hover:bg-[var(--light)] ${
                            active ? "bg-[var(--light)] ring-1 ring-[var(--primary)]" : ""
                          }`}
                        >
                          <span className="flex h-8 w-14 shrink-0 items-center justify-center overflow-hidden">
                            {image ? (
                              <Image
                                src={image}
                                alt={name}
                                width={56}
                                height={32}
                                quality={90}
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                {name}
                              </span>
                            )}
                          </span>
                          <span className={`flex-1 text-sm ${active ? "font-semibold text-[var(--primary)]" : "text-gray-700"}`}>
                            {name}
                          </span>
                          <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-gray-200 px-2 text-xs text-gray-500">
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
              {selectedBrands.size > 0 && (
                <button
                  onClick={() => setSelectedBrands(new Set())}
                  className="mt-3 text-xs font-medium text-[var(--secondary)] hover:underline"
                >
                  Réinitialiser les filtres
                </button>
              )}
            </div>
          </aside>

          {/* Contenu principal */}
          <div className="min-w-0 flex-1">
            {/* Barre d'outils */}
            <div className="mb-5 flex flex-col gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-600">
                Affichage de <strong>{showingFrom}–{showingTo}</strong> sur{" "}
                <strong>{filtered.length}</strong> résultat{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <div className="hidden items-center gap-1 sm:flex">
                  <button
                    onClick={() => setLayout("grid")}
                    aria-label="Affichage grille"
                    className={`flex h-8 w-8 items-center justify-center rounded ${layout === "grid" ? "bg-[var(--primary)] text-white" : "text-gray-400 hover:text-gray-700"}`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setLayout("list")}
                    aria-label="Affichage liste"
                    className={`flex h-8 w-8 items-center justify-center rounded ${layout === "list" ? "bg-[var(--primary)] text-white" : "text-gray-400 hover:text-gray-700"}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <span className="hidden sm:inline">Afficher</span>
                  {perPageOptions.map((n) => (
                    <button
                      key={n}
                      onClick={() => { setPerPage(n); setPage(1); }}
                      className={`px-1.5 ${perPage === n ? "font-bold text-[var(--primary)]" : "hover:text-gray-700"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value as SortKey); setPage(1); }}
                  className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[var(--primary)] focus:outline-none"
                >
                  {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                    <option key={key} value={key}>{sortLabels[key]}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grille produits */}
            {pageItems.length > 0 ? (
              <div
                className={
                  layout === "grid"
                    ? "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
                    : "grid grid-cols-1 gap-4 sm:grid-cols-2"
                }
              >
                {pageItems.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-gray-200 bg-[var(--light)] p-12 text-center">
                <p className="text-gray-600">Aucun produit ne correspond à votre sélection.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition ${
                      p === currentPage
                        ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Texte SEO */}
        {seoText && (
          <div className="mt-12 rounded-xl border border-gray-100 bg-[var(--light)] p-6">
            <h2 className="mb-3 text-lg font-bold text-[var(--dark)]">{category.name}</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">{seoText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
