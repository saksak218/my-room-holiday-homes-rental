import { notFound } from "next/navigation";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHeading } from "@/components/page-heading";
import { questions } from "@/lib/editorial";

const pages = {
  about: { title: "About My Room.", eyebrow: "Our company", intro: "Furnished accommodation for monthly stays in Dubai." },
  contact: { title: "Tell us about your stay.", eyebrow: "Contact the rental team", intro: "Choose a sample contact to see how the team receives an enquiry." },
  faq: { title: "Frequently asked questions.", eyebrow: "Before you enquire", intro: "Find out how to browse, compare and enquire in the preview." },
  privacy: { title: "Preview privacy.", eyebrow: "Information", intro: "How this client demonstration handles information." },
  terms: { title: "Preview terms.", eyebrow: "Information", intro: "How to use the catalogue and simulated enquiry flow." },
} as const;

function pageKey(key: string): key is keyof typeof pages {
  return Object.hasOwn(pages, key);
}

export async function generateMetadata({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  return { title: pageKey(page) ? pages[page].title : "Page unavailable" };
}

export default async function ContentPage({ params }: PageProps<"/[page]">) {
  const { page } = await params;
  if (!pageKey(page)) notFound();
  return <><PageHeading {...pages[page]} />
    <section className="wrap section text-page prose">
      {page === "about" && <><p>My Room Holiday Homes Rental offers furnished accommodation in Dubai. This experience focuses on entire studios and apartments for guests looking for a longer stay in Al Quoz.</p>
        <h2>Find a home that fits your routine.</h2><p>Browse homes by budget, space and location, compare the practical details, and ask the rental team to confirm the terms for your stay.</p><Link className="button button-primary mt-4" href="/properties">Explore properties</Link></>}
      {page === "contact" && <div className="panel"><EnquiryForm /></div>}
      {page === "faq" && <div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>}
      {page === "privacy" && <><h2>Preview data</h2><p>The preview stores sample enquiry details and staff activity in its demonstration database. Use the supplied sample contacts when trying the form.</p><h2>On your device</h2><p>Access cookies keep the preview and staff sessions available. Saved homes and viewing history use local browser storage. You can clear viewing history on the Recently Viewed page.</p></>}
      {page === "terms" && <><h2>Listing and pricing examples</h2><p>Representative listings, photography, rates and availability illustrate the experience. Confirm actual property details, pricing and rental terms with the rental team.</p><h2>Enquiries</h2><p>Using the demo form records a sample request for review. A reservation requires confirmation from the company.</p></>}
    </section>
  </>;
}
