import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles } from "@/data/navigation";
import { siteConfig } from "@/config/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  return { title: article?.title || "Article" };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) notFound();

  return (
    <article className="py-12">
      <div className="container-site max-w-3xl">
        <Link href="/blog" className="text-sm text-[var(--primary)] hover:underline">← Retour au blog</Link>
        <h1 className="mt-4 text-3xl font-bold">{article.title}</h1>
        <div className="mt-6 h-48 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200" />
        <div className="mt-8 space-y-4 leading-relaxed text-gray-600">
          <p>
            Découvrez notre guide complet sur {article.title.toLowerCase()}. 
            L&apos;équipe {siteConfig.name} partage son expertise pour vous aider à faire le meilleur choix.
          </p>
          <p>
            Pour obtenir des conseils personnalisés ou un devis, contactez-nous via WhatsApp ou par téléphone.
          </p>
        </div>
      </div>
    </article>
  );
}
