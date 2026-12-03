import { ArrowLeft, ArrowRight, ArrowUpRight, BedDouble, Building2, CarFront, MapPin, Waves } from "lucide-react";
import Link from "next/link";
import { FilterPanel } from "@/components/filter-panel";
import { EmptyHomes, HomesGrid } from "@/components/home-card";
import { PageHeading } from "@/components/page-heading";
import { FilterFields } from "@/components/search-form";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/form-controls";
import { filterChoices, filterLink, findHomes, readFilters, type Filters } from "@/lib/catalogue";

export const metadata = { title: "Furnished monthly homes in Dubai" };

const shortcuts = [
  { label: "Studios", icon: Building2, key: "type", value: "studio", changes: { bedrooms: undefined } },
  { label: "One bedroom", icon: BedDouble, key: "bedrooms", value: 1, changes: { type: undefined } },
  { label: "Two bedrooms", icon: BedDouble, key: "bedrooms", value: 2, changes: { type: undefined } },
  { label: "Pool access", icon: Waves, key: "amenity", value: "pool", changes: {} },
  { label: "Parking", icon: CarFront, key: "amenity", value: "parking", changes: {} },
] as const;

function QuickFilters({ filters }: { filters: Filters }) {
  return <nav className="quick-filters" aria-label="Quick filters">
    {shortcuts.map(({ label, icon: Icon, key, value, changes }) => {
      const selected = filters[key] === value;
      return <Link className="quick-filter" prefetch={false} key={label} aria-current={selected ? "true" : undefined}
        href={filterLink(filters, { ...changes, [key]: selected ? undefined : value, page: undefined })}>
        <Icon size={16} aria-hidden="true" /> {label}
      </Link>;
    })}
  </nav>;
}

export default async function PropertiesPage({ searchParams }: PageProps<"/properties">) {
  const filters = readFilters(await searchParams);
  const [result, [areas, amenities]] = await Promise.all([findHomes(filters), filterChoices()]);
  const active = Object.entries(filters).filter(([key]) => key !== "page" && key !== "sort");
  const labels = { q: "Search", area: "Location", type: "Type", bedrooms: "Bedrooms", bathrooms: "Bathrooms", capacity: "Guests", min: "Min AED", max: "Max AED", moveIn: "Move-in", amenity: "Amenity" } as Record<string, string>;

  return (
    <>
      <PageHeading eyebrow="Monthly rentals in Al Quoz" title="Explore furnished homes." intro="Filter by the space, location and monthly budget that work for you." />
      <section className="wrap section page-grid catalogue-grid">
        <QuickFilters filters={filters} />
        <div className="catalogue-sidebar">
          <FilterPanel>
            <FilterFields communities={areas} amenities={amenities} filters={filters} />
          </FilterPanel>
          <nav className="catalogue-area" aria-label="Filter by neighbourhood">
            <h2><MapPin size={18} aria-hidden="true" /> Explore by area</h2>
            {areas.map((area) => (
              <Link key={area.id} prefetch={false} aria-current={filters.area === area.id ? "true" : undefined}
                href={filterLink(filters, { area: filters.area === area.id ? undefined : area.id, page: undefined })}>
                {area.name} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <div className="results-bar">
            <h2>{result.total} {result.total === 1 ? "home" : "homes"}</h2>
            <form action="/properties" className="sort-field">
              {active.map(([key, value]) => <input key={key} type="hidden" name={key} value={String(value)} />)}
              <SelectField label="Sort by" name="sort" defaultValue={filters.sort} options={[
                { value: "featured", label: "Featured" }, { value: "lowest", label: "Lowest rent" },
                { value: "highest", label: "Highest rent" }, { value: "largest", label: "Largest first" },
              ]} />
              <Button size="sm" variant="outline" type="submit">Apply</Button>
            </form>
          </div>
          {active.length > 0 && <div className="result-actions">{active.map(([key, value]) => {
            const display = [...areas, ...amenities].find((item) => item.id === value)?.name ?? String(value);
            return <Link aria-label={`Remove ${labels[key]} filter: ${display}`} key={key}
              className="filter-chip" href={filterLink(filters, { [key]: undefined, page: undefined })}>{labels[key]} · {display} ×</Link>;
          })}<Link className="filter-chip" href="/properties">Clear filters</Link></div>}
          {filters.moveIn && <p className="notice">Date matches use sample availability. Ask the rental team to confirm your dates.</p>}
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
