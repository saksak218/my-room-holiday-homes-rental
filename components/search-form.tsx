import { Building2, CalendarDays, MapPin, Search, Wallet } from "lucide-react";
import type { Filters } from "@/lib/catalogue";
import { dubaiToday } from "@/lib/site";
import { Button } from "@/components/ui/button";

type Community = { id: string; name: string };

export function SearchForm({ communities }: { communities: Community[] }) {
  return (
    <form action="/properties" className="hero-search" aria-label="Find a home">
      <label><MapPin size={22} /><span>Location<select name="area" defaultValue=""><option value="">All areas</option>{communities.map((area) => <option key={area.id} value={area.id}>{area.name}</option>)}</select></span></label>
      <label><CalendarDays size={22} /><span>Move-in date<input aria-label="Preferred move-in date" name="moveIn" type="date" min={dubaiToday()} /></span></label>
      <label><Building2 size={22} /><span>Home type<select name="type" defaultValue=""><option value="">Any home type</option><option value="studio">Studio</option><option value="apartment">Apartment</option></select></span></label>
      <label><Wallet size={22} /><span>Monthly budget<select name="max" defaultValue=""><option value="">Any budget</option><option value="7000">Up to AED 7,000</option><option value="10000">Up to AED 10,000</option><option value="13000">Up to AED 13,000</option><option value="17000">Up to AED 17,000</option></select></span></label>
      <Button type="submit"><Search size={19} /> Find my home</Button>
    </form>
  );
}

export function FilterFields({ filters, communities, amenities }: {
  filters: Filters; communities: Community[]; amenities: Community[];
}) {
  return (
    <form className="filter-form" action="/properties">
      <label className="field">Search homes<input name="q" placeholder="e.g. furnished studio" defaultValue={filters.q} maxLength={100} /></label>
      <label className="field">Neighbourhood<select name="area" defaultValue={filters.area ?? ""}><option value="">All neighbourhoods</option>{communities.map((area) => <option key={area.id} value={area.id}>{area.name}</option>)}</select></label>
      <label className="field">Home type<select name="type" defaultValue={filters.type ?? ""}><option value="">Any type</option><option value="studio">Studio</option><option value="apartment">Apartment</option></select></label>
      <div className="form-pair">
        <label className="field">Min AED / month<input type="number" name="min" min="0" max="100000" defaultValue={filters.min} placeholder="Any" /></label>
        <label className="field">Max AED / month<input type="number" name="max" min="0" max="100000" defaultValue={filters.max} placeholder="Any" /></label>
      </div>
      <div className="form-pair">
        <label className="field">Bedrooms<select name="bedrooms" defaultValue={filters.bedrooms ?? ""}><option value="">Any</option><option value="0">Studio</option>{[1, 2, 3, 4].map((bed) => <option key={bed}>{bed}</option>)}</select></label>
        <label className="field">Min bathrooms<select name="bathrooms" defaultValue={filters.bathrooms ?? ""}><option value="">Any</option>{[1, 2, 3, 4].map((bath) => <option key={bath}>{bath}</option>)}</select></label>
      </div>
      <label className="field">Min guests<input type="number" name="capacity" min="1" max="16" defaultValue={filters.capacity} placeholder="Any" /></label>
      <label className="field">Amenity<select name="amenity" defaultValue={filters.amenity ?? ""}><option value="">Any amenity</option>{amenities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label className="field">Sample move-in date<input type="date" name="moveIn" min={dubaiToday()} defaultValue={filters.moveIn} /></label>
      <input type="hidden" name="sort" value={filters.sort ?? "featured"} />
      <Button type="submit"><Search size={17} /> Apply filters</Button>
    </form>
  );
}
