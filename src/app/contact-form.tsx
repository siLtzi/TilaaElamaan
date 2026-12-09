"use client";

import { useState, type FormEvent } from "react";
import type { HomePageContent } from "@/sanity/types";

export function ContactForm({ email, content }: { email?: string; content: HomePageContent["contact"] }) {
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const message = [
      `Nimi: ${values.get("name")}`,
      `Sähköposti: ${values.get("email")}`,
      `Suurin haaste: ${values.get("challenge") || "Ei valintaa"}`,
      "",
      String(values.get("message")).trim(),
    ].join("\n");

    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(content.emailSubject)}&body=${encodeURIComponent(message)}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(message);
      setDraft("");
      setStatus(content.copiedMessage);
    } catch {
      setDraft(message);
      setStatus(content.copyFallbackMessage);
    }
  }

  return (
    <form className="contact-form" method="post" onSubmit={submit}>
      <div className="form-row">
        <label>{content.nameLabel}<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>{content.emailLabel}<input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>{content.challengeLabel}
        <select name="challenge" defaultValue="">
          <option value="">{content.challengePlaceholder}</option>
          {content.challenges.map((challenge) => <option key={challenge}>{challenge}</option>)}
        </select>
      </label>
      <label>{content.messageLabel}
        <textarea name="message" rows={4} maxLength={2000} required />
      </label>
      <button className="button" type="submit">
        <span>{email ? content.emailButton : content.copyButton}</span>
        <span className="button-icon" aria-hidden="true">→</span>
      </button>
      {!email && <p className="form-note">{content.noEmailNote}</p>}
      {status && <p className="form-note" role="status">{status}</p>}
      {draft && <textarea aria-label={content.draftFieldLabel} readOnly value={draft} rows={5} />}
    </form>
  );
}
