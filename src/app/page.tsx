import { HeroSection } from "@/components/home/HeroSection";
import { TopRatedProducts } from "@/components/home/TopRatedProducts";
import { BathroomTabbedSection } from "@/components/home/BathroomTabbedSection";
import { HomeSidebar } from "@/components/home/HomeSidebar";
import { NewArrivalsCarousel } from "@/components/home/NewArrivalsCarousel";
import { BlogCarousel } from "@/components/home/BlogCarousel";
import { PromoBlocks } from "@/components/home/PromoBlocks";
import {
  ServicesBar,
  MainServices,
  UniverseGrid,
  BrandsSection,
  SeoSection,
  WcSuspendusSection,
  BestSellersSection,
} from "@/components/home/Sections";
import {
  universeCategories,
  blogArticles,
  brands,
  homepageProductSlugs,
} from "@/data/navigation";
import { getProductsBySlugs, getAllProducts } from "@/lib/products";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const topRated = getProductsBySlugs(homepageProductSlugs.topRated);

  const bathroomAll = getAllProducts().filter((p) =>
    p.categories.some((c) =>
      [
        "mitigeur-lavabo", "mitigeur-de-douche", "robinetterie", "corps-encastrable",
        "mitigeur-baignoire", "mitigeur-bidet", "robinet",
        "cuvette-suspendue", "bloc-wc-a-poser", "lavabo", "vasque-a-poser",
        "bidet-a-poser", "sanitaire", "bac-a-laver", "baignoire",
        "colonnes-de-douche", "cabines-de-douche", "siphon-de-sol",
        "pommes-de-douche", "receveur", "douche", "miroir",
      ].some((s) => c.slug.includes(s))
    )
  );

  const wcSuspendus = getProductsBySlugs(homepageProductSlugs.wcSuspendus);
  const bestSellers = getProductsBySlugs(homepageProductSlugs.bestSellers);
  const newArrivals = getProductsBySlugs(homepageProductSlugs.newArrivals);

  const sidebarProducts = getAllProducts().slice(0, 4);

  const seoContent = `${siteConfig.name} incarne la référence à Marrakech pour tous les passionnés de salle de bain, d'aménagement intérieur et de design contemporain. Véritable univers d'inspiration, la plateforme dévoile un large éventail de produits soigneusement sélectionnés : sanitaires haut de gamme, meubles de salle de bain innovants, robinetteries design, accessoires tendance et solutions d'équipement pour la cuisine.

Dès les premiers instants, l'esprit ${siteConfig.name} se ressent : une navigation intuitive, des mises en avant de collections modernes et la valorisation de prestigieuses marques reconnues pour leur fiabilité. Sur le site, chaque produit de salle de bain à Marrakech fait l'objet d'une présentation détaillée : photos haute résolution, description technique, conseils pratiques et avis de clients pour aider chacun à faire le choix judicieux.

Le showroom situé à Marrakech propose également une immersion totale dans les univers de la marque, reflétant l'équilibre entre innovation, confort et style contemporain. À travers un accompagnement personnalisé, l'équipe ${siteConfig.name} guide les clients dans la sélection de chaque pièce : lavabos contemporains, vasques sur-mesure, robinetteries chromées, chauffe-eau performants ou encore rangements astucieux.

Soucieux de construire un avenir responsable, ${siteConfig.name} valorise des produits écoresponsables et propose des solutions durables pour limiter l'impact environnemental dans les projets de salles de bain à Marrakech.`;

  return (
    <>
      {/* Full width top sections */}
      <HeroSection />
      <MainServices />
      <TopRatedProducts products={topRated} />
      <ServicesBar />
      <UniverseGrid title="Explorer nos univers produits" items={universeCategories} />

      {/* Sidebar layout section — like sani-expert */}
      <section className="bg-[var(--light)] py-6">
        <div className="container-site flex gap-6">
          {/* Left sidebar */}
          <HomeSidebar recentProducts={sidebarProducts} blogArticles={blogArticles} />

          {/* Main content */}
          <div className="min-w-0 flex-1 space-y-8">
            <BathroomTabbedSection allProducts={bathroomAll} viewAllHref="/categorie/salle-de-bain" />
            <WcSuspendusSection products={wcSuspendus} />
            <BestSellersSection
              title={`Nos meilleures ventes ${siteConfig.name}`}
              products={bestSellers}
              viewAllHref="/produits"
            />
          </div>
        </div>
      </section>

      {/* Full width bottom sections */}
      <NewArrivalsCarousel
        title={`Ce qui vient d'arriver chez ${siteConfig.name}`}
        products={newArrivals}
        viewAllHref="/produits?tri=nouveautes"
      />

      <PromoBlocks />

      <BlogCarousel
        title="Inspiration, conseils et nouveautés salle de bain"
        articles={blogArticles}
      />

      <BrandsSection
        title={`Les marques de confiance ${siteConfig.name}`}
        brands={brands.slice(0, 20)}
      />

      <SeoSection
        title={`${siteConfig.name} : l'univers de la salle de bain design et de l'aménagement à Marrakech`}
        content={seoContent}
      />
    </>
  );
}
