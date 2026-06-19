"use client";

import Link from "next/link";
import Image from "next/image";
import { Carousel } from "./Carousel";

interface BlogArticle {
  title: string;
  slug: string;
  image?: string;
}

interface Props {
  title: string;
  articles: BlogArticle[];
}

export function BlogCarousel({ title, articles }: Props) {
  if (!articles.length) return null;

  return (
    <section className="py-10">
      <div className="container-site">
        <h2 className="mb-6 text-xl font-bold text-[var(--dark)] md:text-2xl">{title}</h2>
        <Carousel itemsPerView={4}>
          {articles.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}

function BlogCard({ article }: { article: BlogArticle }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
    >
      {/* Image pleine largeur — remplit le cadre */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1024 / 853" }}>
        {article.image ? (
          <Image
            src={article.image}
            alt={article.title}
            fill
            quality={90}
            className="object-cover transition duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gray-100 text-4xl">📰</div>
        )}
      </div>
      <div className="flex flex-1 items-start p-4">
        <h3 className="line-clamp-3 text-sm font-medium leading-snug text-gray-800 group-hover:text-[var(--primary)]">
          {article.title}
        </h3>
      </div>
    </Link>
  );
}
