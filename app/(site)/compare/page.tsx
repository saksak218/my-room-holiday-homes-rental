import { CompareFromDevice, Comparison } from "@/components/comparison";
import { PageHeading } from "@/components/page-heading";
import { requirePreview } from "@/lib/access";
import { homesById } from "@/lib/catalogue";

export const metadata = { title: "Compare furnished homes" };

export default async function ComparePage({ searchParams }: PageProps<"/compare">) {
  await requirePreview();
  const { homes: query } = await searchParams;
  const comparison = typeof query === "string" ? await homesById(query) : null;
  return <><PageHeading eyebrow="Your shortlist" title="Compare homes." intro="Review monthly rent, inclusions and the details that matter before enquiring." />
    <section className="wrap section">{comparison ? <Comparison {...comparison} /> : <CompareFromDevice />}</section></>;
}
