"use client";

import * as Popover from "@radix-ui/react-popover";
import * as Select from "@radix-ui/react-select";
import { CalendarDays, Check, ChevronDown, ChevronUp } from "lucide-react";
import dynamic from "next/dynamic";
import { useId, useState, type ReactNode, type Ref } from "react";
import { formatDate } from "@/lib/site";

const SearchCalendar = dynamic(() => import("@/components/search-calendar"), {
  ssr: false,
  loading: () => <p className="search-calendar-loading" role="status">Loading calendar…</p>,
});

type FieldProps = {
  label: string;
  name: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  controlRef?: Ref<HTMLButtonElement>;
  onBlur?: () => void;
  heroIcon?: ReactNode;
  error?: string;
};

export type SelectOption = { value: string; label: string };

function Field({ id, label, heroIcon, error, children }: {
  id: string; label: string; heroIcon?: ReactNode; error?: string; children: ReactNode;
}) {
  if (heroIcon) return <>{children}</>;
  return (
    <div className="field">
      <label id={id + "-label"} htmlFor={id}>{label}</label>
      {children}
      {error && <span id={id + "-error"} className="error-text">{error}</span>}
    </div>
  );
}

function TriggerContent({ label, id, heroIcon, leading, children }: {
  label: string; id: string; heroIcon?: ReactNode; leading?: ReactNode; children: ReactNode;
}) {
  return <>
    {heroIcon && <span className="search-field-icon">{heroIcon}</span>}
    {leading}
    <span className={heroIcon ? "search-field-copy" : "form-control-copy"}>
      {heroIcon && <span className="search-field-label" id={id + "-label"}>{label}</span>}
      <span className={heroIcon ? "search-field-value" : "form-control-value"}>{children}</span>
    </span>
    <ChevronDown className="search-field-chevron" size={16} aria-hidden="true" />
  </>;
}

export function SelectField({ options, ...props }: FieldProps & { options: SelectOption[] }) {
  const initial = props.defaultValue ?? options[0]?.value ?? "";
  return <SelectPicker key={initial} {...props} initial={initial} options={options} />;
}

function SelectPicker({ options, initial, name, label, heroIcon, value, onValueChange, controlRef, onBlur, error }: {
  options: SelectOption[]; initial: string;
} & FieldProps) {
  const id = useId();
  const [selected, setSelected] = useState(initial);
  const current = value ?? selected;
  const currentLabel = options.find((option) => option.value === current)?.label;

  return (
    <Field id={id} label={label} heroIcon={heroIcon} error={error}>
      <Select.Root value={":" + current} onValueChange={(encoded) => {
        const next = encoded.slice(1);
        setSelected(next);
        onValueChange?.(next);
      }} disabled={!options.length}>
        <Select.Trigger id={id} ref={controlRef} onBlur={onBlur} className={heroIcon ? "search-field" : "form-control"}
          aria-labelledby={id + "-label"} aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined}>
          <TriggerContent id={id} label={label} heroIcon={heroIcon}>
            <Select.Value>{currentLabel ?? (options.length ? "Select an option" : "No options available")}</Select.Value>
          </TriggerContent>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="search-popup search-select-popup" position="popper" sideOffset={8} align="start"
            collisionPadding={12} aria-labelledby={id + "-label"}>
            <Select.ScrollUpButton className="search-select-scroll"><ChevronUp size={16} aria-hidden="true" /></Select.ScrollUpButton>
            <Select.Viewport>
              {options.map((option) => (
                <Select.Item key={option.value} value={":" + option.value} className="search-option">
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator><Check size={17} aria-hidden="true" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.ScrollDownButton className="search-select-scroll"><ChevronDown size={16} aria-hidden="true" /></Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
      {options.length > 0 && (!heroIcon || current) && <input type="hidden" name={name} value={current} />}
    </Field>
  );
}

export function DateField({ defaultValue = "", ...props }: FieldProps & { today?: string; placeholder?: string }) {
  return <DatePicker key={defaultValue} {...props} defaultValue={defaultValue} />;
}

function DatePicker({ today, placeholder = "Any date", defaultValue = "", name, label, heroIcon, value, onValueChange, controlRef, onBlur, error }: FieldProps & {
  today?: string; placeholder?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue);
  const current = value ?? selected;

  function chooseDate(date: string) {
    setSelected(date);
    onValueChange?.(date);
    setOpen(false);
  }

  return (
    <Field id={id} label={label} heroIcon={heroIcon} error={error}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger id={id} ref={controlRef} onBlur={onBlur} className={heroIcon ? "search-field" : "form-control"}
          aria-labelledby={id + "-label"} aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : id + "-value"}>
          <TriggerContent id={id} label={label} heroIcon={heroIcon}
            leading={!heroIcon && <CalendarDays className="form-control-icon" size={17} aria-hidden="true" />}>
            <span id={id + "-value"}>{current ? formatDate(current) : placeholder}</span>
          </TriggerContent>
        </Popover.Trigger>
        {current && <input type="hidden" name={name} value={current} />}
        <Popover.Portal>
          <Popover.Content className="search-popup search-calendar-popup" side="top" sideOffset={8} align="start" collisionPadding={12}
            aria-labelledby={id + "-calendar"}>
            <h2 className="sr-only" id={id + "-calendar"}>Choose a move-in date</h2>
            <SearchCalendar today={today} value={current} onSelect={chooseDate} />
            <div className="search-calendar-footer">
              <span>Dubai time</span>
              <button className="text-link" type="button" onClick={() => chooseDate("")}>{placeholder === "Any date" ? "Any date" : "Clear date"}</button>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </Field>
  );
}
