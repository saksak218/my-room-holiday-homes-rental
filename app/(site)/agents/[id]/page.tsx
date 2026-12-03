import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { database } from "@/db";
import { agents } from "@/db/schema";

export default async function AgentPage({ params }: PageProps<"/agents/[id]">) {
  const { id } = await params;
  const agent = await database().query.agents.findFirst({ where: eq(agents.id, id) });
  if (!agent) notFound();
  return <><PageHeading eyebrow={agent.title} title={agent.name + "."} intro={agent.description} />
    <section className="wrap section"><Link className="button button-primary" href="/contact">Send an enquiry</Link></section></>;
}
