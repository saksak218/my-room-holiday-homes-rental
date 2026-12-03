import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { JournalArticle } from "@/lib/editorial";

export function JournalCards({ articles }: { articles: JournalArticle[] }) {
  return (
    <div className="journal-grid">
      {articles.map((article) => (
        <article className="journal-card" key={article.slug}>
          <div className="journal-card-image">
            <Image src={article.image} alt={article.imageAlt} fill
              sizes="(max-width: 520px) calc(100vw - 32px), (max-width: 767px) 47vw, 420px" />
          </div>
          <div className="journal-content">
            <span className="journal-category">{article.category}</span>
            <h3><Link className="journal-card-link" prefetch={false} href={`/journal/${article.slug}`}>{article.title}</Link></h3>
            <p>{article.intro}</p>
            <span className="text-link" aria-hidden="true">Read guide <ArrowUpRight size={16} /></span>
          </div>
        </article>
      ))}
    </div>
  );
}
