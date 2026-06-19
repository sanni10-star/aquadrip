import Link from "next/link";
import Image from "next/image";

const blocks = [
  {
    title: "Pack rénovation salle de bain",
    desc: "Économisez du temps et de l'argent avec nos packs WC, douche et robinetterie complète. Des solutions prêtes à installer.",
    cta: "Découvrir les Packs",
    href: "/categorie/salle-de-bain",
    image: "/images/promo/pack-renovation-crop.webp",
    footerBg: "bg-white",
    textColor: "text-gray-800",
    btnClass: "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]",
  },
  {
    title: "Chauffage & économie d'énergie",
    desc: "Consultez nos experts pour choisir votre pompe à chaleur ou chaudière. Solutions garanties et certifiées pour un hiver serein.",
    cta: "Voir l'expertise chauffage",
    href: "/categorie/chauffage",
    image: "/images/promo/chauffage-crop.webp",
    footerBg: "bg-[#c41e3a]",
    textColor: "text-white",
    btnClass: "bg-white text-gray-800 hover:bg-gray-100",
  },
  {
    title: "Robinetterie Design",
    desc: "Sublimez votre cuisine ou salle de bain avec notre sélection de mitigeurs noirs mat, laiton brossé et robinets thermostatiques.",
    cta: "Shopper la collection",
    href: "/categorie/mitigeur-lavabo",
    image: "/images/promo/robinetterie-design-crop.webp",
    footerBg: "bg-white",
    textColor: "text-gray-800",
    btnClass: "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]",
  },
];

export function PromoBlocks() {
  return (
    <section className="py-8">
      <div className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {blocks.map((block) => (
          <Link
            key={block.title}
            href={block.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
          >
            {/* Bannière produit sani-expert — recadrée, pleine largeur */}
            <div className="relative aspect-[2/1] w-full overflow-hidden">
              <Image
                src={block.image}
                alt={block.title}
                fill
                quality={95}
                priority
                unoptimized
                className="object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Texte + bouton */}
            <div
              className={`flex flex-col items-center gap-2 px-5 pb-5 pt-4 text-center ${block.footerBg} ${block.textColor}`}
            >
              <h3 className="text-base font-bold leading-snug md:text-lg">{block.title}</h3>
              <p className="max-w-[280px] text-xs leading-relaxed opacity-90 md:text-sm">{block.desc}</p>
              <span
                className={`mt-1 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold md:text-sm ${block.btnClass}`}
              >
                {block.cta}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
