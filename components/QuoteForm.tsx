"use client";

import { useState } from "react";
import { site } from "@/content/site";

type Status = { kind: "idle" | "sending" | "sent" | "error"; msg?: string; link?: string };

const field = "mt-1 w-full rounded-sm border border-line bg-ivory px-3 py-3 text-ink placeholder:text-muted/70 focus:border-gold-dark";
const label = "block text-sm font-medium text-ink";

function whatsappLink(d: Record<string, string>) {
  const text = [
    `Bună ziua! Aș dori o ofertă de la ${site.name}.`,
    `Nume: ${d.nume}`,
    `Telefon: ${d.telefon}`,
    `Eveniment: ${d.tip}`,
    `Data: ${d.data || "-"}`,
    `Invitați: ${d.invitati || "-"}`,
    d.mesaj ? `Mesaj: ${d.mesaj}` : "",
  ].filter(Boolean).join("\n");
  return `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function QuoteForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!site.formspreeId) {
      const link = whatsappLink(data);
      window.open(link, "_blank", "noopener");
      setStatus({ kind: "sent", msg: "Am deschis WhatsApp cu cererea completată — apăsați „Trimite” acolo.", link });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus({ kind: "sent", msg: "Mulțumim! Cererea a fost trimisă. Vă contactăm în curând." });
    } catch {
      setStatus({ kind: "error", msg: "Cererea nu a putut fi trimisă. Încercați pe WhatsApp sau sunați-ne.", link: whatsappLink(Object.fromEntries(new FormData(form)) as Record<string, string>) });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="nume" className={label}>Nume *</label>
        <input id="nume" name="nume" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="telefon" className={label}>Telefon *</label>
        <input id="telefon" name="telefon" type="tel" required autoComplete="tel" inputMode="tel" pattern="[\d\s+\(\)\.\-]{9,}" title="Număr de telefon, minim 9 cifre" className={field} />
      </div>
      <div>
        <label htmlFor="tip" className={label}>Tip eveniment *</label>
        <select id="tip" name="tip" required className={field} defaultValue="">
          <option value="" disabled>Alegeți…</option>
          {site.eventTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="data" className={label}>Data dorită</label>
        <input id="data" name="data" type="date" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="invitati" className={label}>Număr estimat de invitați</label>
        <input id="invitati" name="invitati" type="number" min={1} inputMode="numeric" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="mesaj" className={label}>Mesaj</label>
        <textarea id="mesaj" name="mesaj" rows={4} className={field} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status.kind === "sending"} className="rounded-full bg-ink px-8 py-4 font-medium text-white hover:bg-gold-dark disabled:opacity-60">
          {status.kind === "sending" ? "Se trimite…" : site.formspreeId ? "Trimite cererea" : "Trimite cererea pe WhatsApp"}
        </button>
        <p className="text-sm text-muted">Sau sunați: <a className="font-medium text-gold-dark underline" href={`tel:${site.phone.tel}`}>{site.phone.display}</a></p>
      </div>
      <p role="status" className={`sm:col-span-2 text-sm ${status.kind === "error" ? "text-red-800" : "text-ink"}`}>
        {status.msg}
        {status.link && <> <a href={status.link} target="_blank" rel="noopener" className="font-medium text-gold-dark underline">Nu s-a deschis? Apăsați aici.</a></>}
      </p>
    </form>
  );
}
