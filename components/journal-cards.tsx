import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { JournalArticle } from "@/lib/editorial";

export function JournalCards({ articles, layout = "grid" }: { articles: JournalArticle[]; layout?: "grid" | "list" }) {
  return (
    <div className={layout === "list" ? "journal-list" : "journal-grid"}>
      {articles.map((article) => (
        <article className="journal-card" key={article.slug}>
          <div className="journal-card-image">
            <Image src={article.image} alt={article.imageAlt} fill
              sizes={layout === "list" ? "96px" : "(max-width: 600px) 106px, (max-width: 900px) 45vw, (max-width: 1408px) 30vw, 420px"} />
          </div>
          <div className="journal-content">
            <div className="journal-card-meta">
              <span className="journal-category">{article.category}</span>
              <ArrowUpRight className="journal-arrow" size={17} aria-hidden="true" />
            </div>
            <h3><Link className="journal-card-link" prefetch={false} href={`/journal/${article.slug}`}>{article.title}</Link></h3>
            <p>{article.intro}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
