import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FilterPanel } from "@/components/filter-panel";
import { EmptyHomes, HomesGrid } from "@/components/home-card";
import { PageHeading } from "@/components/page-heading";
import { FilterFields } from "@/components/search-form";
import { Button } from "@/components/ui/button";
import { requirePreview } from "@/lib/access";
import { filterChoices, filterLink, findHomes, readFilters } from "@/lib/catalogue";

export const metadata = { title: "Furnished monthly homes in Dubai" };

export default async function PropertiesPage({ searchParams }: PageProps<"/properties">) {
  await requirePreview();
  const filters = readFilters(await searchParams);
  const [result, [areas, amenities]] = await Promise.all([findHomes(filters), filterChoices()]);
  const active = Object.entries(filters).filter(([key]) => key !== "page" && key !== "sort");
  const labels = { q: "Search", area: "Location", type: "Type", bedrooms: "Bedrooms", bathrooms: "Bathrooms", capacity: "Guests", min: "Min AED", max: "Max AED", moveIn: "Move-in", amenity: "Amenity" } as Record<string, string>;

  return (
    <>
      <PageHeading eyebrow="Monthly rentals in Al Quoz" title="Explore furnished homes." intro="Filter by the space, location and monthly budget that work for you." />
      <section className="wrap section page-grid">
        <FilterPanel>
          <FilterFields communities={areas} amenities={amenities} filters={filters} />
        </FilterPanel>
        <div>
          <div className="results-bar">
            <h2>{result.total} {result.total === 1 ? "home" : "homes"}</h2>
            <form action="/properties" className="sort-field">
              {active.map(([key, value]) => <input key={key} type="hidden" name={key} value={String(value)} />)}
              <label htmlFor="sort">Sort</label><select id="sort" name="sort" defaultValue={filters.sort ?? "featured"}><option value="featured">Featured</option><option value="lowest">Lowest rent</option><option value="highest">Highest rent</option><option value="largest">Largest first</option></select>
              <Button size="sm" variant="outline" type="submit">Apply</Button>
            </form>
          </div>
          {active.length > 0 && <div className="result-actions">{active.map(([key, value]) => {
            const display = [...areas, ...amenities].find((item) => item.id === value)?.name ?? String(value);
            return <Link aria-label={`Remove ${labels[key]} filter: ${display}`} key={key}
              className="filter-chip" href={filterLink(filters, { [key]: undefined, page: undefined })}>{labels[key]} · {display} ×</Link>;
          })}<Link className="filter-chip" href="/properties">Clear filters</Link></div>}
          {filters.moveIn && <p className="notice">Date matches use sample availability. Current dates are confirmed by the rental team.</p>}
          {result.homes.length ? <HomesGrid homes={result.homes} /> :
            <EmptyHomes title="No homes match these filters." description="Try another move-in date, broaden your budget or clear your filters." label="Clear filters" />}
          {result.pages > 1 && <nav className="pager" aria-label="Results pages">
            {result.page > 1 && <Button asChild variant="outline" size="sm"><Link href={filterLink(filters, { page: result.page - 1 })}><ArrowLeft size={16} /> Previous</Link></Button>}
            <span>Page {result.page} of {result.pages}</span>
            {result.page < result.pages && <Button asChild variant="outline" size="sm"><Link href={filterLink(filters, { page: result.page + 1 })}>Next <ArrowRight size={16} /></Link></Button>}
          </nav>}
        </div>
      </section>
    </>
  );
}
