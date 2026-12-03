"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { TriggerContent } from "@/components/ui/field-trigger-content";
import type { SelectOption } from "@/components/ui/form-controls";

export function HeroSearchField({ name, label, heroIcon, options }: {
  name: string;
  label: string;
  heroIcon: ReactNode;
  options?: SelectOption[];
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const shouldOpen = useRef(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [controls, setControls] = useState<typeof import("@/components/ui/form-controls")>();

  async function open() {
    shouldOpen.current = true;
    if (status === "loading") return;
    trigger.current?.focus({ preventScroll: true });
    setStatus("loading");
    try {
      const loaded = await import("@/components/ui/form-controls");
      if (shouldOpen.current && document.activeElement === trigger.current) setControls(loaded);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  if (controls) {
    return options
      ? <controls.SelectField defaultOpen label={label} name={name} heroIcon={heroIcon} options={options} />
      : <controls.DateField defaultOpen label={label} name={name} heroIcon={heroIcon} />;
  }

  const message = status === "loading" ? "Opening…" : status === "error" ? "Try again" : "";
  return (
    <>
      <button ref={trigger} className="search-field" type="button" aria-labelledby={id + "-label"}
        role={options ? "combobox" : undefined} aria-haspopup={options ? "listbox" : "dialog"} aria-expanded={false}
        onClick={() => void open()}
        onKeyDown={(event) => {
          if (event.key === "Escape") shouldOpen.current = false;
          if (options && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault();
            void open();
          }
        }}>
        <TriggerContent id={id} label={label} heroIcon={heroIcon}>
          {message || (options?.[0]?.label ?? "Any date")}
        </TriggerContent>
      </button>
      <span className="sr-only" role="status">{message}</span>
    </>
  );
}
