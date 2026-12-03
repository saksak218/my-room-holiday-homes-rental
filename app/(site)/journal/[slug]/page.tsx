import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { journal } from "@/lib/editorial";

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  return { title: journal.find((article) => article.slug === slug)?.title ?? "Article unavailable" };
}
export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = journal.find((entry) => entry.slug === slug);
  if (!article) notFound();
  return <><PageHeading eyebrow="The My Room journal" title={article.title + "."} intro={article.intro} />
    <article className="wrap section prose text-page">{article.paragraphs.map((text) => <p key={text}>{text}</p>)}<Link className="button button-navy mt-5" href="/journal">Back to journal</Link></article></>;
}
