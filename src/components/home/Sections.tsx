import Link from "next/link";
import Image from "next/image";
import {
  Truck,
  Lock,
  Tag,
  Headphones,
  Star,
  Wrench,
  Bath,
  Waves,
  Flame,
  Gauge,
  Sun,
  Droplets,
  Shield,
} from "lucide-react";
import { services } from "@/data/navigation";
import { mainServices } from "@/config/site";
import type { Product } from "@/types";

const icons = {
  truck: Truck,
  lock: Lock,
  tag: Tag,
  headphones: Headphones,
  star: Star,
};

const serviceIcons = {
  wrench: Wrench,
  bath: Bath,
  waves: Waves,
  flame: Flame,
  gauge: Gauge,
  sun: Sun,
  droplets: Droplets,
  shield: Shield,
};

export function MainServices() {
  return (
    <section className="py-10">
      <div className="container-site">
        <div className="mb-7 text-center">
          <p className="section-kicker">Votre Solution</p>
          <h2 className="section-title mt-1">
            Nos domaines d&apos;expertise
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {mainServices.map((service) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] || Wrench;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-lg"
              >
                {/* Photo du domaine */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f8f9fb]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    quality={90}
                    className="object-contain p-4 transition duration-300 group-hover:scale-[1.06]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-md">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>
                {/* Titre + description */}
                <div className="flex flex-1 flex-col gap-1 border-t border-gray-100 p-4">
                  <h3 className="text-base font-bold text-[var(--dark)] group-hover:text-[var(--primary)]">
                    {service.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-gray-500">{service.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesBar() {
  return (
    <section className="py-5">
      <div className="container-site">
        <div className="flex flex-wrap items-center justify-between gap-y-3 rounded-full bg-[var(--primary)] px-8 py-5 shadow-md">
          {services.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons] || Star;
            return (
              <div key={service.title} className="flex items-center gap-3">
                {i > 0 && (
                  <div className="hidden h-10 w-px bg-white/30 lg:block" />
                )}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{service.title}</p>
                    <p className="text-xs text-white/80">{service.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CategoryGrid({
  title,
  items,
}: {
  title: string;
  items: { name: string; slug: string; icon?: string; image?: string }[];
}) {
  return (
    <section className="py-10">
      <div className="container-site">
        <h2 className="mb-6 text-center text-xl font-bold md:text-2xl">{title}</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/categorie/${item.slug}`}
              className="group flex flex-col items-center rounded-lg border border-[var(--border)] bg-white p-4 transition hover:border-[var(--primary)] hover:shadow-md"
            >
              {item.image ? (
                <div className="relative mb-2 h-16 w-16 category-circle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
              ) : (
                <span className="mb-2 text-3xl">{item.icon || "🛁"}</span>
              )}
              <span className="text-center text-xs font-medium text-gray-700 group-hover:text-[var(--primary)] sm:text-sm">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UniverseGrid({
  title,
  items,
}: {
  title: string;
  items: { name: string; slug: string; image?: string }[];
}) {
  return (
    <section className="py-8 bg-[var(--light)]">
      <div className="container-site">
        <h2 className="mb-6 text-xl font-bold text-[var(--dark)] md:text-2xl">{title}</h2>
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/categorie/${item.slug}`}
              className="group flex flex-col items-center gap-2 text-center"
            >
              <div className="category-circle relative h-20 w-20 shadow-sm lg:h-24 lg:w-24">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    quality={90}
                    className="object-cover"
                    sizes="96px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-2xl">🛁</div>
                )}
              </div>
              <span className="text-xs font-medium text-gray-700 group-hover:text-[var(--primary)] sm:text-sm">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogSection({
  title,
  articles,
}: {
  title: string;
  articles: { title: string; slug: string; image?: string }[];
}) {
  return (
    <section className="py-10 bg-[var(--light)]">
      <div className="container-site">
        <h2 className="mb-6 text-xl font-bold text-[var(--dark)] md:text-2xl">{title}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {articles.slice(0, 8).map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    quality={85}
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-3xl">
                    📰
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-3 text-sm font-medium text-gray-800 group-hover:text-[var(--primary)]">
                  {article.title}
                </h3>
                <span className="mt-3 text-xs font-semibold text-[var(--primary)]">
                  Lire l&apos;article →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandsSection({ brands, title }: { brands: string[]; title: string }) {
  return (
    <section className="py-10 border-t border-[var(--border)] bg-white">
      <div className="container-site">
        <h2 className="mb-6 text-center text-xl font-bold text-[var(--dark)]">{title}</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {brands.map((brand) => (
            <span
              key={brand}
              className="rounded-lg border border-gray-200 bg-gray-50 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[var(--primary)] hover:text-[var(--primary)] hover:shadow-sm"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeoSection({ title, content }: { title: string; content: string }) {
  return (
    <section className="py-10 bg-[var(--light)]">
      <div className="container-site max-w-4xl">
        <h2 className="mb-4 text-xl font-bold">{title}</h2>
        <div className="space-y-3 text-sm leading-relaxed text-gray-600">
          {content.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WcSuspendusSection({ products, viewAllHref = "/categorie/cuvette-suspendue" }: { products: Product[]; viewAllHref?: string }) {
  if (!products.length) return null;
  return (
    <div>
      {/* Bannière sombre */}
      <div className="mb-4 flex items-center justify-between rounded-xl bg-[#1a2f4e] px-5 py-3 text-white">
        <h2 className="text-base font-bold md:text-lg">Découvrez notre sélection de WC suspendus</h2>
        <Link
          href={viewAllHref}
          className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#1a2f4e] transition hover:bg-gray-100"
        >
          Voir tous les WC
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {products.slice(0, 5).map((p) => (
          <WcCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

function WcCard({ product }: { product: Product }) {
  const category = product.categories.map((c) => c.name).join(", ");
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
      {product.isNew && (
        <span className="absolute left-2 top-2 z-20 rounded-full bg-green-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">Nouveau</span>
      )}
      <Link href={`/produit/${product.slug}`} className="relative flex h-[230px] items-center justify-center overflow-hidden bg-transparent p-2.5 md:h-[240px]">
        {product.image ? (
          <Image src={product.image} alt={product.name} fill quality={90}
            className="object-contain p-1.5 transition duration-300 group-hover:scale-[1.08]"
            sizes="(max-width: 640px) 50vw, 20vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-200">Pas d&apos;image</div>
        )}
        <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-full transition-transform duration-200 group-hover:translate-y-0">
          <Link href={`/produit/${product.slug}`} className="block bg-[var(--primary)] py-2.5 text-center text-xs font-semibold text-white hover:bg-[var(--primary-dark)]">
            Voir le produit
          </Link>
        </div>
      </Link>
      <div className="flex flex-col gap-0.5 p-3 pb-4">
        <Link href={`/produit/${product.slug}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-gray-800 hover:text-[var(--primary)]">{product.name}</h3>
        </Link>
        {category && <p className="text-xs text-gray-400">{category}</p>}
      </div>
    </article>
  );
}

export function BestSellersSection({ products, title, viewAllHref = "/produits" }: { products: Product[]; title: string; viewAllHref?: string }) {
  if (!products.length) return null;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-bold text-[var(--dark)]">{title}</h2>
        <Link href={viewAllHref} className="text-sm font-medium text-[var(--primary)] hover:underline">
          Voir plus
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-0 divide-y divide-gray-100 [&>*:nth-child(odd)]:border-t-0 [&>*:nth-child(even)]:border-t-0">
        {products.slice(0, 8).map((p, i) => (
          <Link
            key={p.id}
            href={`/produit/${p.slug}`}
            className={`group flex items-center gap-3 py-3 transition hover:opacity-90 ${i >= 2 ? "border-t border-gray-100" : ""}`}
          >
            {/* Vignette produit */}
            <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  quality={90}
                  className="object-contain p-1.5 transition duration-200 group-hover:scale-[1.06]"
                  sizes="68px"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-2xl text-gray-200">🛁</div>
              )}
            </div>
            {/* Nom + catégorie */}
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-gray-800 group-hover:text-[var(--primary)]">
                {p.name}
              </p>
              {p.categories?.[0]?.name && (
                <p className="mt-0.5 text-[11px] font-medium text-[var(--primary)]">
                  {p.categories[0].name}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
