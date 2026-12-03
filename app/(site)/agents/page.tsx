import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { database } from "@/db";
import { requirePreview } from "@/lib/access";

export const metadata = { title: "Rental team" };

export default async function TeamPage() {
  await requirePreview();
  const team = await database().query.agents.findMany();
  return <><PageHeading eyebrow="My Room" title="Meet the rental team." intro="Ask about a home, a preferred area or the details of your monthly stay." />
    <section className="wrap section homes-grid">{team.map((agent) => <article className="panel form-stack" key={agent.id}><span className="brand-mark">{agent.initials}</span><h3>{agent.name}</h3><p>{agent.title}</p><Link className="button button-outline" href={`/agents/${agent.id}`}>View profile</Link></article>)}</section></>;
}
