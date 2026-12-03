import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { JournalCards } from "@/components/journal-cards";
import { PageHeading } from "@/components/page-heading";
import { journal } from "@/lib/editorial";

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = journal.find((entry) => entry.slug === slug);
  return { title: article?.title ?? "Article unavailable", description: article?.intro };
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = journal.find((entry) => entry.slug === slug);
  if (!article) notFound();
  return <>
    <PageHeading eyebrow={article.category} title={article.title} intro={article.intro} />
    <div className="wrap section">
      <article>
        <figure className="journal-lead">
          <Image src={article.image} alt={article.imageAlt} fill loading="eager"
            sizes="(max-width: 1408px) 92vw, 1312px" />
        </figure>
        <div className="prose journal-story">
          {article.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <Link className="text-link" prefetch={false} href="/journal"><ArrowLeft size={16} aria-hidden="true" /> All guides</Link>
        </div>
      </article>
      <section className="journal-related">
        <h2>More from the journal</h2>
        <JournalCards articles={journal.filter((entry) => entry.slug !== slug).slice(0, 3)} />
      </section>
    </div>
  </>;
}
