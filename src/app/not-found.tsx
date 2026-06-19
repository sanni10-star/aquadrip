import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="section-kicker mb-2">Erreur 404</p>
      <h1 className="text-3xl font-bold text-[var(--dark)] md:text-4xl">Page introuvable</h1>
      <p className="mt-4 max-w-md text-gray-600">
        Cette page n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil ou parcourez
        nos produits.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-cta">
          Accueil
        </Link>
        <Link
          href="/produits"
          className="inline-block rounded-full border-2 border-[var(--primary)] px-5 py-2.5 text-sm font-bold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
        >
          Tous les produits
        </Link>
        <Link
          href="/contact"
          className="inline-block rounded-full border-2 border-[var(--secondary)] px-5 py-2.5 text-sm font-bold text-[var(--secondary)] hover:bg-[var(--secondary)] hover:text-white"
        >
          Contact
        </Link>
      </div>
      <p className="mt-8 text-sm text-gray-500">
        Besoin d&apos;aide ?{" "}
        <a
          href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
          className="font-semibold text-green-700 hover:underline"
        >
          WhatsApp {siteConfig.phone}
        </a>
      </p>
    </div>
  );
}
