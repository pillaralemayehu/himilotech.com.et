import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getCurrentUser, audit } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { storeUpload } from "@/lib/storage";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return NextResponse.json({ error: "Invalid origin." }, { status: 403 });

  const form = await req.formData();
  const file = form.get("file");
  const alt = String(form.get("alt") ?? "").slice(0, 300);
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  try {
    const stored = await storeUpload(file);
    const media = await prisma.media.create({ data: { ...stored, alt } });
    await audit(user, "upload", stored.filename);
    revalidatePath("/admin/media");
    return NextResponse.json({ ok: true, media });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
