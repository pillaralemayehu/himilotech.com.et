import "server-only";

/** Optional e-mail notification for new inquiries via the Resend HTTP API. */
export async function notifyInquiry(i: { type: string; name: string; email: string; company?: string | null; service?: string | null; message: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  if (!key || !to) return;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIFY_EMAIL_FROM || "HimiloX Website <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()),
        reply_to: i.email,
        subject: `New ${i.type.replace("_", " ").toLowerCase()} from ${i.name}`,
        html: `<p><b>${esc(i.name)}</b> &lt;${esc(i.email)}&gt;${i.company ? ` · ${esc(i.company)}` : ""}</p>${i.service ? `<p>Service: ${esc(i.service)}</p>` : ""}<p style="white-space:pre-wrap">${esc(i.message)}</p><p><a href="${site}/admin/inquiries">Open in the CMS</a></p>`,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (e) {
    console.error("[notify] failed", (e as Error).message);
  }
}
