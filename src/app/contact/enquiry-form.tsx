"use client";

import { ArrowIcon } from "@/components/ui/icons";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import styles from "./contact.module.css";

const options = [...services.map(({ id, title }) => ({ id, title })), { id: "other", title: "Other / not sure yet" }];

function DraftForm({ initialService }: { initialService: string }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const previewRef = useRef<HTMLTextAreaElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selection = options.find(option => option.id === data.get("service"));
    const details = String(data.get("details") ?? "").trim();
    if (!selection || details.length < 10) {
      setError("Please choose a service and describe your garment in at least 10 characters.");
      detailsRef.current?.focus();
      return;
    }
    const name = String(data.get("firstName") ?? "").trim();
    const date = String(data.get("deadline") ?? "");
    const deadline = date ? new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
    setDraft([
      "Hello, I would like to ask about a tailoring service.",
      "",
      "Service: " + selection.title,
      "Garment / adjustments: " + details,
      ...(deadline ? ["Preferred completion date: " + deadline] : []),
      "",
      "Could you advise on suitability, a quotation and availability?",
      ...(name ? ["", "Thank you,", name] : ["", "Thank you."]),
    ].join("\n"));
    setError("");
    setStatus("Your enquiry draft is ready. Nothing has been sent.");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Copied. You can now use this draft when contacting the shop. Nothing has been sent.");
    } catch {
      previewRef.current?.focus();
      previewRef.current?.select();
      setStatus("Automatic copying is unavailable. The draft is selected; copy it manually.");
    }
  }

  return (
    <div>
      <form method="post" className={styles.form} onSubmit={prepare} onChange={() => { setDraft(""); setStatus(""); setError(""); }}>
        <div className={styles.field}>
          <label htmlFor="enquiry-service">Service <span aria-hidden="true">*</span></label>
          <select id="enquiry-service" name="service" defaultValue={initialService} required>
            <option value="" disabled>Choose a service</option>
            {options.map(option => <option value={option.id} key={option.id}>{option.title}</option>)}
          </select>
        </div>
        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="enquiry-name">First name <span className={styles.optional}>(optional)</span></label>
            <input id="enquiry-name" name="firstName" type="text" autoComplete="given-name" maxLength={80} placeholder="Your first name" />
          </div>
          <div className={styles.field}>
            <label htmlFor="enquiry-deadline">Preferred completion date <span className={styles.optional}>(optional)</span></label>
            <input id="enquiry-deadline" name="deadline" type="date" />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="enquiry-details">Tell us about your garment <span aria-hidden="true">*</span></label>
          <textarea ref={detailsRef} id="enquiry-details" name="details" rows={5} minLength={10} maxLength={1000} required placeholder="For example: I have a pair of wool trousers that need shortening by a few centimetres." aria-describedby="enquiry-help" />
          <p id="enquiry-help">Describe the garment, the adjustment or repair, and anything important about the fit or deadline. Please avoid sensitive personal information.</p>
        </div>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button type="submit" className="button-link button-link--primary">Prepare enquiry <ArrowIcon /></button>
      </form>
      <p role="status" className={styles.status}>{status}</p>
      {draft && (
        <div className={styles.preview}>
          <label htmlFor="enquiry-preview">Your enquiry draft</label>
          <textarea ref={previewRef} id="enquiry-preview" value={draft} readOnly rows={9} />
          <button type="button" onClick={copyDraft} className="button-link button-link--outline">Copy enquiry <ArrowIcon /></button>
        </div>
      )}
    </div>
  );
}

export function EnquiryForm() {
  const params = useSearchParams();
  const requested = params.get("service") ?? "";
  const initialService = options.some(option => option.id === requested) ? requested : "";
  return <DraftForm key={initialService} initialService={initialService} />;
}
