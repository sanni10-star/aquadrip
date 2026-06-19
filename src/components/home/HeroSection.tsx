import Link from "next/link";
import Image from "next/image";
import { Droplets } from "lucide-react";
import { ImageSlider } from "@/components/home/ImageSlider";
import { featuredCategories, heatingPromo } from "@/data/navigation";

export function HeroSection() {
  return (
    <section className="bg-[var(--surface-muted)] py-3">
      <div className="container-site">
        {/* 3 colonnes toujours côte à côte */}
        <div className="flex h-[480px] gap-3 lg:h-[540px]">

          {/* ── Slider (45%) ── */}
          <div className="w-[45%] shrink-0">
            <ImageSlider />
          </div>

          {/* ── Bannière chauffage (25%) ── */}
          <div className="w-[25%] shrink-0">
            <Link
              href={heatingPromo.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-gradient-to-b from-[#1c2027] to-[#2b3240] p-5 text-white"
            >
              {/* Texte en haut */}
              <div className="relative z-10">
                <span className="text-xs font-semibold text-amber-400">{heatingPromo.badge}</span>
                <h3 className="mt-1 text-xl font-bold leading-tight text-amber-400 lg:text-2xl xl:text-3xl">
                  {heatingPromo.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-300 lg:text-sm">
                  {heatingPromo.desc}
                </p>
              </div>

              {/* Image produit centrée en bas */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center" style={{ top: "45%" }}>
                <Image
                  src={heatingPromo.image}
                  alt={heatingPromo.title}
                  fill
                  quality={95}
                  className="object-contain object-bottom transition group-hover:scale-105"
                  sizes="25vw"
                />
              </div>
            </Link>
          </div>

          {/* ── Nos Incontournables (30%) ── */}
          <div className="flex-1 flex flex-col rounded-xl border border-[var(--border)] bg-white px-4 py-4 shadow-sm">
            {/* Titre */}
            <div className="mb-4 flex shrink-0 items-center gap-2">
              <Droplets className="h-5 w-5 text-[var(--primary)]" />
              <h3 className="text-base font-bold text-gray-800 lg:text-lg">
                Nos Incontournables
              </h3>
            </div>

            {/* Grille 4×2 */}
            <div className="grid flex-1 grid-cols-4 grid-rows-2 gap-2">
              {featuredCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categorie/${cat.slug}`}
                  className="group flex flex-col items-center justify-center gap-1 text-center"
                >
                  <div className="category-circle relative h-16 w-16 shadow-sm lg:h-[72px] lg:w-[72px]">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      quality={90}
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <span className="line-clamp-2 text-[10px] font-medium leading-tight text-gray-700 group-hover:text-[var(--primary)] lg:text-xs">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
