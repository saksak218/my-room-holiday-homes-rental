"use client";

import { DayPicker, TZDate } from "@daypicker/react";
import "@daypicker/react/style.css";
import { dubaiDate, dubaiTimeZone, dubaiToday } from "@/lib/site";

function calendarDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return TZDate.tz(dubaiTimeZone, year, month - 1, day);
}

export default function SearchCalendar({ today = dubaiToday(), value, onSelect }: {
  today?: string;
  value: string;
  onSelect: (date: string) => void;
}) {
  const earliest = calendarDate(today);
  const selected = value ? calendarDate(value) : undefined;

  return (
    <DayPicker mode="single" timeZone={dubaiTimeZone} weekStartsOn={1} today={earliest}
      startMonth={earliest} defaultMonth={selected ?? earliest} disabled={{ before: earliest }}
      selected={selected} autoFocus fixedWeeks
      onSelect={(date) => onSelect(date ? dubaiDate(date) : "")}
    />
  );
}
