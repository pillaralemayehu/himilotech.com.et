"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Variant = "CONTACT" | "SERVICE_REQUEST" | "CAREER";

export function InquiryForm({
  variant,
  services = [],
  budgets = [],
  timelines = [],
  success,
  defaults = {},
  submitLabel,
}: {
  variant: Variant;
  services?: string[];
  budgets?: string[];
  timelines?: string[];
  success: string;
  defaults?: { service?: string; subject?: string };
  submitLabel?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const body: Record<string, unknown> = { type: variant, source: typeof window !== "undefined" ? window.location.pathname : undefined };
    fd.forEach((v, k) => {
      if (k !== "consent") body[k] = String(v);
    });
    body.consent = fd.get("consent") === "on";
    if (variant === "CAREER" && body.portfolio) {
      body.message = `${body.message}\n\nLinks: ${body.portfolio}`;
      delete body.portfolio;
    }
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === "done" ? (
        <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-gold/40 bg-gold/10 p-8" role="status">
          <CheckCircle2 className="h-10 w-10 text-gold-deep" aria-hidden="true" />
          <p className="mt-4 font-display text-xl font-semibold">Received</p>
          <p className="mt-2 text-mute">{success}</p>
          <button type="button" onClick={() => setState("idle")} className="link-arrow mt-6">Send another message</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} className="relative grid gap-5" initial={false}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field">Full name *<input className="input" name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
            <label className="field">Email *<input className="input" name="email" type="email" required maxLength={200} autoComplete="email" /></label>
            <label className="field">Phone<input className="input" name="phone" type="tel" maxLength={40} autoComplete="tel" /></label>
            {variant !== "CAREER" ? (
              <label className="field">Organisation{variant === "SERVICE_REQUEST" && " *"}<input className="input" name="company" required={variant === "SERVICE_REQUEST"} maxLength={160} autoComplete="organization" /></label>
            ) : (
              <label className="field">Role you are applying for *<input className="input" name="subject" required maxLength={200} defaultValue={defaults.subject} /></label>
            )}
          </div>

          {variant === "CONTACT" && (
            <label className="field">Subject<input className="input" name="subject" maxLength={200} defaultValue={defaults.subject} /></label>
          )}

          {variant === "SERVICE_REQUEST" && (
            <div className="grid gap-5 sm:grid-cols-3">
              <label className="field">Service *
                <select className="input" name="service" required defaultValue={defaults.service || ""}>
                  <option value="" disabled>Choose…</option>
                  {services.map((s) => <option key={s}>{s}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="field">Budget
                <select className="input" name="budget" defaultValue="">
                  <option value="">Prefer not to say</option>
                  {budgets.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="field">Timeline
                <select className="input" name="timeline" defaultValue="">
                  <option value="">Choose…</option>
                  {timelines.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
          )}

          {variant === "CAREER" && (
            <label className="field">CV, LinkedIn or portfolio links<input className="input" name="portfolio" maxLength={500} placeholder="https://…" /></label>
          )}

          <label className="field">
            {variant === "SERVICE_REQUEST" ? "Project brief *" : variant === "CAREER" ? "Why HimiloX? *" : "Message *"}
            <textarea className="input min-h-[150px] resize-y" name="message" required minLength={10} maxLength={5000}
              placeholder={variant === "SERVICE_REQUEST" ? "What are you trying to achieve, who are the users, and what exists today?" : undefined} />
          </label>

          {/* Honeypot: hidden from people, tempting for bots */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          <label className="flex items-start gap-3 text-sm text-mute">
            <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[#D3A02A]" />
            <span>I agree that HimiloX may store these details to respond to my request, as described in the <Link href="/legal/privacy" className="underline decoration-gold underline-offset-2">privacy policy</Link>.</span>
          </label>

          {error && <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{error}</p>}

          <button type="submit" disabled={state === "sending"} className="btn-ink justify-self-start px-7 py-3.5 disabled:opacity-60">
            {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
            {state === "sending" ? "Sending…" : submitLabel ?? "Send"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
