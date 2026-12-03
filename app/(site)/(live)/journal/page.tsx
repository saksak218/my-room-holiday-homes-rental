import { JournalCards } from "@/components/journal-cards";
import { PageHeading } from "@/components/page-heading";
import { journal } from "@/lib/editorial";

export const metadata = { title: "Dubai rental journal" };
export default function JournalPage() {
  return <><PageHeading eyebrow="The My Room journal" title="A guide to settling in." intro="Practical reading for choosing a furnished home and planning a longer stay in Dubai." />
    <section className="wrap section" aria-labelledby="journal-guides">
      <h2 className="sr-only" id="journal-guides">Dubai rental guides</h2>
      <JournalCards articles={journal} />
    </section></>;
}
