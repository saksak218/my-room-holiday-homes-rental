"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { DateField, SelectField } from "@/components/ui/form-controls";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry-actions";
import { dubaiToday, enquiryContacts } from "@/lib/site";

type Property = { id: string; title: string; capacity: number };

export function EnquiryForm({ property }: { property?: Property }) {
  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { listingId: property?.id, sampleContact: "alex", moveIn: "", months: 1, occupants: 1, submissionId: "" },
  });
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [submissionId, setSubmissionId] = useState("");
  const { errors, isSubmitting } = form.formState;
  const contact = form.watch("sampleContact");

  async function send(input: EnquiryInput) {
    setError("");
    try {
      const response = await submitEnquiry(input);
      if ("error" in response && response.error) setError(response.error);
      else if (response.id) setResult(response.id);
    } catch {
      setError("We couldn’t submit the enquiry. Try again to send the same request.");
    }
  }

  if (result) return <div className="success-panel" role="status"><CheckCircle2 size={23} /><h3>Demo enquiry recorded</h3><p>Your sample request is in the staff inbox. Reference {result.slice(0, 8).toUpperCase()}.</p></div>;

  return (
    <form className="form-stack" noValidate onSubmit={(event) => {
      const id = submissionId || crypto.randomUUID();
      setSubmissionId(id);
      form.setValue("submissionId", id);
      void form.handleSubmit(send)(event);
    }}>
      <p className="notice">This is a simulated enquiry. Choose a sample contact to try the staff handoff.</p>
      <Controller control={form.control} name="sampleContact" render={({ field }) => (
        <SelectField label="Sample contact" name={field.name} value={field.value} controlRef={field.ref}
          onValueChange={field.onChange} onBlur={field.onBlur} options={Object.entries(enquiryContacts).map(([value, entry]) => ({ value, label: entry.name }))} />
      )} />
      <label className="field">Sample email<input readOnly value={enquiryContacts[contact].email} /></label>
      <Controller control={form.control} name="moveIn" render={({ field, fieldState }) => (
        <DateField label="Preferred move-in date" name={field.name} value={field.value} controlRef={field.ref}
          today={dubaiToday()} placeholder="Choose a date" onValueChange={field.onChange} onBlur={field.onBlur}
          error={fieldState.invalid ? "Choose today or a future move-in date." : undefined} />
      )} />
      <div className="form-pair">
        <label className="field">Stay length (months)<input type="number" min="1" max="24" aria-invalid={Boolean(errors.months)} {...form.register("months", { valueAsNumber: true })} />{errors.months && <span className="error-text">Choose 1 to 24 months.</span>}</label>
        <label className="field">Guests<input type="number" min="1" max={property?.capacity ?? 16} aria-invalid={Boolean(errors.occupants)} {...form.register("occupants", { valueAsNumber: true })} />{errors.occupants && <span className="error-text">Enter a valid guest count.</span>}</label>
      </div>
      {error && <p className="error-text" role="alert">{error}</p>}
      <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Recording…" : "Submit demo enquiry"} <ArrowRight size={16} /></Button>
    </form>
  );
}

export function ContactActions({ property }: { property: Property }) {
  const [dialog, setDialog] = useState<"enquiry" | "whatsapp" | null>(null);
  return <>
    <Button onClick={() => setDialog("enquiry")}>Enquire about this home <ArrowRight size={16} /></Button>
    <Button variant="outline" onClick={() => setDialog("whatsapp")}><MessageCircle size={16} /> WhatsApp preview</Button>
    <Modal open={dialog !== null} onOpenChange={(open) => { if (!open) setDialog(null); }}
      title={dialog === "whatsapp" ? "WhatsApp message preview" : "Enquire about this home"}>
      {dialog === "whatsapp" ? <><p className="notice">This preview shows the message the renter would start with.</p><p>Hello My Room, I’m interested in {property.title}. Could you help me confirm the monthly rate and availability for my dates?</p></>
        : <><p className="fine-print mb-3">{property.title}</p><EnquiryForm property={property} /></>}
    </Modal>
  </>;
}
