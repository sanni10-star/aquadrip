import Link from "next/link";
import { siteConfig, mainServices } from "@/config/site";
import { brands } from "@/data/navigation";
import { SocialLinks } from "@/components/layout/SocialLinks";

export function Footer() {
  return (
    <footer className="mt-16 border-t-4 border-[var(--secondary)] bg-[var(--dark)] text-gray-300">
      {/* Bandeau identité de marque */}
      <div className="bg-gradient-to-r from-[var(--primary-dark)] via-[var(--primary)] to-[var(--primary-dark)]">
        <div className="container-site flex flex-col items-center gap-5 py-8 text-center md:flex-row md:justify-between md:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-white.svg"
            alt={siteConfig.name}
            width={280}
            height={72}
            className="h-16 w-auto md:h-[72px]"
          />
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-white">
              <span className="text-[var(--sun)]">Votre Solution :</span>{" "}
              Plomberie, Sanitaire, Piscine, Chauffage, Pompage, Énergie solaire, Irrigation &amp; Isolation
            </p>
            <div className="mt-4 flex flex-col items-center gap-3 md:items-start">
              <SocialLinks variant="footer" />
              <p className="text-xs text-white/80">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-[var(--sun)]">
                  {siteConfig.phone}
                </a>
                {" · "}
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--sun)]">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="section-title-footer">Besoin d&apos;aide</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="footer-link">Contactez-nous</Link></li>
            <li><Link href="/faq" className="footer-link">Questions fréquentes</Link></li>
            <li><Link href="/retours" className="footer-link">Retour et remboursement</Link></li>
            <li><Link href="/services" className="footer-link">Services {siteConfig.name}</Link></li>
            <li><Link href="/blog" className="footer-link">Guides d&apos;achat</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="section-title-footer">Le groupe {siteConfig.name}</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/qui-sommes-nous" className="footer-link">Qui sommes-nous ?</Link></li>
            <li><Link href="/offres-emploi" className="footer-link">Nos offres d&apos;emploi</Link></li>
            <li><Link href="/promotions" className="footer-link">Nos promotions</Link></li>
            <li><Link href="/livraison" className="footer-link">Paiement &amp; livraison</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="section-title-footer">Nos services</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {mainServices.map((service) => (
              <li key={service.title}>
                <Link href={service.href} className="footer-link">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="section-title-footer">Newsletter</h3>
          <p className="mb-3 text-sm text-gray-400">Recevez les dernières mises à jour et promotions.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Votre e-mail"
              className="flex-1 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-[var(--secondary)] focus:outline-none"
            />
            <button type="submit" className="rounded-lg bg-[var(--secondary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--secondary-dark)]">
              OK
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-site">
          <p className="mb-4 text-center text-sm font-medium text-white">Les marques de confiance {siteConfig.name}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {brands.slice(0, 20).map((brand) => (
              <span key={brand} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20 py-4">
        <div className="container-site flex flex-col items-center justify-between gap-3 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong className="text-[var(--sun)]">{siteConfig.name.toUpperCase()}</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/cgv" className="footer-link">CGV</Link>
            <Link href="/donnees-personnelles" className="footer-link">Données personnelles</Link>
            <Link href="/mentions-legales" className="footer-link">Mentions légales</Link>
            <Link href="/marques" className="footer-link">Nos marques</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
