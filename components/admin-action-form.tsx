"use client";

import { useActionState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export type FormResult = { error?: string; success?: string };

export function AdminActionForm({ action, children, label, compact = false }: {
  action: (previous: FormResult, form: FormData) => Promise<FormResult>;
  children: ReactNode;
  label: string;
  compact?: boolean;
}) {
  const [state, dispatch, pending] = useActionState(action, {});
  return <form action={dispatch} className={compact ? "inline-controls" : "form-stack"}>
    {children}<Button type="submit" size={compact ? "sm" : "default"} disabled={pending}>{pending ? "Saving…" : label}</Button>
    {state.error && <p role="alert" className="error-text">{state.error}</p>}
    {state.success && <p role="status" className="success-panel">{state.success}</p>}
  </form>;
}
