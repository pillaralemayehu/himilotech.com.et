import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { clientIp, hashIp } from "@/lib/auth";
import { notifyInquiry } from "@/lib/notify";

const str = (max: number) => z.string().trim().max(max);
const schema = z.object({
  type: z.enum(["CONTACT", "SERVICE_REQUEST", "CAREER"]),
  name: str(120).min(2, "Please enter your name."),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(200),
  phone: str(40).optional(),
  company: str(160).optional(),
  service: str(160).optional(),
  budget: str(80).optional(),
  timeline: str(80).optional(),
  subject: str(200).optional(),
  message: str(5000).min(10, "Please write at least a sentence or two."),
  source: str(200).optional(),
  consent: z.literal(true, { error: "Please agree to be contacted." }),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

export async function POST(req: Request) {
  // Same-origin check: browsers always send Origin on cross-site POSTs.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return NextResponse.json({ error: "Invalid origin." }, { status: 403 });

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    if (first?.path[0] === "website") return NextResponse.json({ ok: true }); // silently drop bots
    return NextResponse.json({ error: first?.message ?? "Please check the form." }, { status: 422 });
  }
  const d = parsed.data;
  const ipHash = hashIp(await clientIp());

  try {
    const recent = await prisma.inquiry.count({ where: { ipHash, createdAt: { gte: new Date(Date.now() - 10 * 60 * 1000) } } });
    if (recent >= 5) return NextResponse.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });

    await prisma.inquiry.create({
      data: {
        type: d.type, name: d.name, email: d.email, phone: d.phone || null, company: d.company || null,
        service: d.service || null, budget: d.budget || null, timeline: d.timeline || null,
        subject: d.subject || null, message: d.message, source: d.source || null, ipHash,
      },
    });
  } catch (e) {
    console.error("[inquiries] save failed", (e as Error).message);
    return NextResponse.json({ error: "We could not save your message. Please email us directly." }, { status: 500 });
  }
  await notifyInquiry(d);
  return NextResponse.json({ ok: true });
}
