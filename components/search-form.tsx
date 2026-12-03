import { Search } from "lucide-react";
import type { Filters } from "@/lib/catalogue";
import { dubaiToday } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { DateField, SelectField } from "@/components/ui/form-controls";

type Community = { id: string; name: string };

export function FilterFields({ filters, communities, amenities }: {
  filters: Filters; communities: Community[]; amenities: Community[];
}) {
  return (
    <form className="filter-form" action="/properties">
      <label className="field">Search homes<input name="q" placeholder="e.g. furnished studio" defaultValue={filters.q} maxLength={100} /></label>
      <SelectField label="Neighbourhood" name="area" defaultValue={filters.area} options={[
        { value: "", label: "All neighbourhoods" }, ...communities.map(({ id, name }) => ({ value: id, label: name })),
      ]} />
      <SelectField label="Home type" name="type" defaultValue={filters.type} options={[
        { value: "", label: "Any type" }, { value: "studio", label: "Studio" }, { value: "apartment", label: "Apartment" },
      ]} />
      <div className="form-pair">
        <label className="field">Min AED / month<input type="number" name="min" min="0" max="100000" defaultValue={filters.min} placeholder="Any" /></label>
        <label className="field">Max AED / month<input type="number" name="max" min="0" max="100000" defaultValue={filters.max} placeholder="Any" /></label>
      </div>
      <div className="form-pair">
        <SelectField label="Bedrooms" name="bedrooms" defaultValue={filters.bedrooms?.toString()} options={[
          { value: "", label: "Any" }, { value: "0", label: "Studio" },
          ...[1, 2, 3, 4, 5, 6].map((count) => ({ value: String(count), label: String(count) })),
        ]} />
        <SelectField label="Min bathrooms" name="bathrooms" defaultValue={filters.bathrooms?.toString()} options={[
          { value: "", label: "Any" },
          ...[1, 2, 3, 4, 5, 6, 7, 8].map((count) => ({ value: String(count), label: String(count) })),
        ]} />
      </div>
      <label className="field">Min guests<input type="number" name="capacity" min="1" max="16" defaultValue={filters.capacity} placeholder="Any" /></label>
      <SelectField label="Amenity" name="amenity" defaultValue={filters.amenity} options={[
        { value: "", label: "Any amenity" }, ...amenities.map(({ id, name }) => ({ value: id, label: name })),
      ]} />
      <DateField label="Sample move-in date" today={dubaiToday()} name="moveIn" defaultValue={filters.moveIn} />
      <input type="hidden" name="sort" value={filters.sort ?? "featured"} />
      <Button type="submit"><Search size={17} /> Apply filters</Button>
    </form>
  );
}
