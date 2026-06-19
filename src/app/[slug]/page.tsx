import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";

const pages: Record<string, { title: string; content: string }> = {
  "qui-sommes-nous": {
    title: "Qui sommes-nous ?",
    content: `${siteConfig.name} est votre partenaire de confiance pour l'aménagement de salles de bain, la robinetterie et les équipements sanitaires au Maroc. Notre mission est de vous accompagner dans tous vos projets de rénovation et de construction avec des produits de qualité et un service client expert.`,
  },
  contact: {
    title: "Contact",
    content: `Pour toute question ou demande de devis, contactez-nous par téléphone au ${siteConfig.phone}, par WhatsApp ou par e-mail à ${siteConfig.email}. Notre équipe est à votre disposition du lundi au samedi.`,
  },
  faq: {
    title: "Questions fréquentes",
    content: "Retrouvez ici les réponses aux questions les plus fréquentes concernant nos produits, la livraison, les retours et le paiement. Pour toute autre question, n'hésitez pas à nous contacter.",
  },
  services: {
    title: "Services",
    content: `${siteConfig.name} propose un accompagnement personnalisé, des conseils d'experts, la livraison rapide et un service après-vente réactif pour tous vos projets d'aménagement.`,
  },
  "offres-emploi": {
    title: "Offres d'emploi",
    content: "Rejoignez notre équipe dynamique ! Consultez nos offres d'emploi et envoyez votre candidature.",
  },
  "suivre-commande": {
    title: "Suivez votre commande",
    content: "Entrez votre numéro de commande pour suivre l'état de votre livraison.",
  },
  "liste-souhaits": {
    title: "Liste de souhaits",
    content: "Votre liste de souhaits est vide. Parcourez notre catalogue et ajoutez vos produits favoris.",
  },
  cgv: {
    title: "Conditions générales de ventes",
    content: "Consultez nos conditions générales de vente régissant l'utilisation de notre site et l'achat de nos produits.",
  },
  "mentions-legales": {
    title: "Mentions légales",
    content: `Site édité par ${siteConfig.name}. ${siteConfig.address}. Contact: ${siteConfig.email}`,
  },
  "donnees-personnelles": {
    title: "Données personnelles",
    content: "Nous nous engageons à protéger vos données personnelles conformément à la réglementation en vigueur.",
  },
  livraison: {
    title: "Paiement & livraison",
    content: "Nous proposons plusieurs modes de paiement sécurisés et une livraison rapide sur Marrakech et dans tout le Maroc.",
  },
  promotions: {
    title: "Nos promotions",
    content: "Découvrez nos offres et promotions en cours sur une sélection de produits.",
  },
  marques: {
    title: "Nos marques",
    content: "Nous distribuons les plus grandes marques du secteur sanitaire, robinetterie et équipement de la maison.",
  },
  retours: {
    title: "Retour et remboursement",
    content: "Consultez notre politique de retour et de remboursement pour plus d'informations.",
  },
  connexion: {
    title: "Connexion",
    content: "Connectez-vous à votre compte pour suivre vos commandes et gérer votre liste de souhaits.",
  },
  blog: {
    title: "Guides d'achat & Blog",
    content: "Retrouvez nos guides d'achat, conseils d'experts et actualités sur la salle de bain et l'aménagement.",
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return { title: "Page introuvable" };
  return { title: page.title };
}

export default async function StaticPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug];

  if (!page) notFound();

  return (
    <div className="py-12">
      <div className="container-site max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold">{page.title}</h1>
        <p className="leading-relaxed text-gray-600">{page.content}</p>
        {slug === "contact" && (
          <div className="mt-8 space-y-2 rounded-lg border border-[var(--border)] p-6">
            <p><strong>Téléphone:</strong> {siteConfig.phone}</p>
            <p><strong>WhatsApp:</strong> {siteConfig.whatsapp}</p>
            <p><strong>E-mail:</strong> {siteConfig.email}</p>
            <p><strong>Adresse:</strong> {siteConfig.address}</p>
          </div>
        )}
      </div>
    </div>
  );
}
