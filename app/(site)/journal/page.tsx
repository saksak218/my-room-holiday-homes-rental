import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { journal } from "@/lib/editorial";

export const metadata = { title: "Dubai rental journal" };
export default function JournalPage() {
  return <><PageHeading eyebrow="The My Room journal" title="A guide to settling in." intro="Practical reading for planning a longer stay." />
    <section className="wrap section area-grid">{journal.map((article) => <article key={article.slug} className="panel form-stack"><h3>{article.title}</h3><p>{article.intro}</p><Link className="button button-outline" href={`/journal/${article.slug}`}>Read article <ArrowUpRight size={16} /></Link></article>)}</section></>;
}
