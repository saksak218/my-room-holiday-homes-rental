import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function TriggerContent({ label, id, heroIcon, leading, children }: {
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
