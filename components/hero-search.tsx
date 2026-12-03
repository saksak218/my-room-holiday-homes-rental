"use client";

import * as Popover from "@radix-ui/react-popover";
import * as Select from "@radix-ui/react-select";
import { Building2, CalendarDays, Check, ChevronDown, ChevronUp, MapPin, Search, Wallet, type LucideIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { useId, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/site";

const SearchCalendar = dynamic(() => import("@/components/search-calendar"), {
  ssr: false,
  loading: () => <p className="search-calendar-loading" role="status">Loading calendar…</p>,
});

type Option = { id: string; name: string };
const anyValue = "any";
const homeTypes = [
  { id: "studio", name: "Studio" },
  { id: "apartment", name: "Apartment" },
];
const budgets = [7000, 10000, 13000, 17000].map((amount) => ({
  id: String(amount),
  name: `AED ${amount.toLocaleString("en-AE")} max`,
}));

function SearchFieldContent({ icon: Icon, label, labelId, children }: {
  icon: LucideIcon;
  label: string;
  labelId: string;
  children: ReactNode;
}) {
  return <>
    <span className="search-field-icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
    <span className="search-field-copy">
      <span className="search-field-label" id={labelId}>{label}</span>
      <span className="search-field-value">{children}</span>
    </span>
    <ChevronDown className="search-field-chevron" size={15} aria-hidden="true" />
  </>;
}

function SearchSelect({ icon, label, name, fallback, options }: {
  icon: LucideIcon;
  label: string;
  name: string;
  fallback: string;
  options: Option[];
}) {
  const labelId = useId();
  const [value, setValue] = useState(anyValue);
  const choices = [{ id: anyValue, name: fallback }, ...options];

  return (
    <Select.Root name={value === anyValue ? undefined : name} value={value} onValueChange={setValue}>
      <Select.Trigger className="search-field" aria-labelledby={labelId}>
        <SearchFieldContent icon={icon} label={label} labelId={labelId}>
          <Select.Value>{choices.find((option) => option.id === value)?.name ?? fallback}</Select.Value>
        </SearchFieldContent>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="search-popup search-select-popup" position="popper" sideOffset={8} align="start"
          collisionPadding={12} aria-labelledby={labelId}>
          <Select.ScrollUpButton className="search-select-scroll"><ChevronUp size={16} aria-hidden="true" /></Select.ScrollUpButton>
          <Select.Viewport>
            {choices.map((option) => (
              <Select.Item key={option.id} value={option.id} className="search-option">
                <Select.ItemText>{option.name}</Select.ItemText>
                <Select.ItemIndicator><Check size={17} aria-hidden="true" /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
          <Select.ScrollDownButton className="search-select-scroll"><ChevronDown size={16} aria-hidden="true" /></Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

function MoveInField({ today }: { today: string }) {
  const labelId = useId();
  const calendarLabelId = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  function chooseDate(date: string) {
    setValue(date);
    setOpen(false);
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="search-field" aria-labelledby={labelId} aria-describedby={labelId + "-value"}>
        <SearchFieldContent icon={CalendarDays} label="Move-in date" labelId={labelId}>
          <span id={labelId + "-value"}>{value ? formatDate(value) : "Any date"}</span>
        </SearchFieldContent>
      </Popover.Trigger>
      {value && <input type="hidden" name="moveIn" value={value} />}
      <Popover.Portal>
        <Popover.Content className="search-popup search-calendar-popup" side="top" sideOffset={8} align="start" collisionPadding={12}
          aria-labelledby={calendarLabelId}>
          <h2 className="sr-only" id={calendarLabelId}>Choose a move-in date</h2>
          <SearchCalendar today={today} value={value} onSelect={chooseDate} />
          <div className="search-calendar-footer">
            <span>Dubai time</span>
            <button className="text-link" type="button" onClick={() => chooseDate("")}>Any date</button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function HeroSearch({ communities, today }: { communities: Option[]; today: string }) {
  return (
    <form action="/properties" className="hero-search" aria-label="Find a home">
      <SearchSelect label="Location" name="area" icon={MapPin} fallback="All areas" options={communities} />
      <MoveInField today={today} />
      <SearchSelect label="Home type" name="type" icon={Building2} fallback="Any type" options={homeTypes} />
      <SearchSelect label="Monthly budget" name="max" icon={Wallet} fallback="Any budget" options={budgets} />
      <Button type="submit" className="hero-search-submit"><Search size={20} aria-hidden="true" /> Search homes</Button>
    </form>
  );
}
