import { Building2, CalendarDays, MapPin, Search, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DateField, SelectField } from "@/components/ui/form-controls";

const homeTypes = [
  { value: "", label: "Any type" },
  { value: "studio", label: "Studio" },
  { value: "apartment", label: "Apartment" },
];
const budgets = [
  { value: "", label: "Any budget" },
  ...[7000, 10000, 13000, 17000].map((amount) => ({
    value: String(amount),
    label: `AED ${amount.toLocaleString("en-AE")} max`,
  })),
];

export function HeroSearch({ communities, today }: { communities: { id: string; name: string }[]; today: string }) {
  return (
    <form action="/properties" className="hero-search" aria-label="Find a home">
      <SelectField label="Location" name="area" heroIcon={<MapPin size={19} aria-hidden="true" />} options={[
        { value: "", label: "All areas" }, ...communities.map(({ id, name }) => ({ value: id, label: name })),
      ]} />
      <DateField label="Move-in date" name="moveIn" today={today} heroIcon={<CalendarDays size={19} aria-hidden="true" />} />
      <SelectField label="Home type" name="type" heroIcon={<Building2 size={19} aria-hidden="true" />} options={homeTypes} />
      <SelectField label="Monthly budget" name="max" heroIcon={<Wallet size={19} aria-hidden="true" />} options={budgets} />
      <Button type="submit" className="hero-search-submit"><Search size={20} aria-hidden="true" /> Search homes</Button>
    </form>
  );
}
