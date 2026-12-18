"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { attemptLogin, audit, hashPassword, logout, requireAdmin, requireUser, validatePassword } from "@/lib/auth";
import { BLOCK_MAP } from "@/lib/content/blocks";
import { COLLECTION_MAP } from "@/lib/content/collections";
import { coerce, validate, type Field } from "@/lib/content/fields";
import { deleteStored } from "@/lib/storage";
import bcrypt from "bcryptjs";

export type ActionResult = { ok: true; id?: string; message?: string } | { ok: false; error: string };

function refreshSite() {
  revalidatePath("/", "layout");
}

/* ───────── Auth ───────── */

export async function loginAction(_: unknown, fd: FormData): Promise<{ error?: string; email?: string }> {
  const email = String(fd.get("email") ?? "").slice(0, 200);
  const password = String(fd.get("password") ?? "").slice(0, 200);
  if (!email || !password) return { error: "Enter your email and password.", email };
  const r = await attemptLogin(email, password);
  if (!r.ok) return { error: r.error, email };
  redirect("/admin");
}

export async function logoutAction() {
  await logout();
  redirect("/admin/login");
}

export async function changeOwnPassword(_: unknown, fd: FormData): Promise<ActionResult> {
  const me = await requireUser();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  const u = await prisma.user.findUniqueOrThrow({ where: { id: me.id } });
  if (!(await bcrypt.compare(current, u.passwordHash))) return { ok: false, error: "Your current password is incorrect." };
  if (next !== confirm) return { ok: false, error: "The new passwords do not match." };
  const weak = validatePassword(next);
  if (weak) return { ok: false, error: weak };
  await prisma.user.update({ where: { id: me.id }, data: { passwordHash: await hashPassword(next), tokenVersion: { increment: 1 } } });
  await audit(me, "change-password", me.email);
  await logout();
  redirect("/admin/login?changed=1");
}

/* ───────── Content blocks ───────── */

export async function saveBlock(key: string, data: Record<string, unknown>): Promise<ActionResult> {
  const me = await requireUser();
  const def = BLOCK_MAP[key];
  if (!def) return { ok: false, error: "Unknown block." };
  const clean = coerce(def.fields, data);
  const errors = validate(def.fields, clean);
  if (errors.length) return { ok: false, error: errors.join(" ") };
  await prisma.contentBlock.upsert({
    where: { key },
    update: { data: clean as Prisma.InputJsonValue, updatedBy: me.email },
    create: { key, data: clean as Prisma.InputJsonValue, updatedBy: me.email },
  });
  await audit(me, "update-content", key);
  refreshSite();
  return { ok: true, message: "Saved and published." };
}

export async function resetBlock(key: string): Promise<ActionResult> {
  const me = await requireUser();
  await prisma.contentBlock.deleteMany({ where: { key } });
  await audit(me, "reset-content", key);
  refreshSite();
  return { ok: true, message: "Restored the default content." };
}

/* ───────── Collections ───────── */

function toPrismaData(fields: Field[], clean: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    let v = clean[f.name];
    if (f.type === "date") v = v ? new Date(String(v)) : new Date();
    if (f.type === "number" && v === null) v = f.name === "order" ? 0 : null;
    if ((f.type === "image" || f.type === "file" || f.type === "url") && v === "") v = null;
    if ((f.name === "seoTitle" || f.name === "seoDesc" || f.name === "quote") && v === "") v = null;
    out[f.name] = v;
  }
  return out;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const delegate = (model: string) => (prisma as any)[model];

export async function saveRecord(col: string, id: string | null, data: Record<string, unknown>): Promise<ActionResult> {
  const me = await requireUser();
  const def = COLLECTION_MAP[col];
  if (!def) return { ok: false, error: "Unknown collection." };
  const clean = coerce(def.fields, data);
  const errors = validate(def.fields, clean);
  if (errors.length) return { ok: false, error: errors.join(" ") };
  const payload = toPrismaData(def.fields, clean);
  try {
    const rec = id
      ? await delegate(def.model).update({ where: { id }, data: payload })
      : await delegate(def.model).create({ data: payload });
    await audit(me, id ? `update-${col}` : `create-${col}`, String(payload[def.titleField] ?? rec.id));
    refreshSite();
    revalidatePath(`/admin/c/${col}`);
    return { ok: true, id: rec.id, message: "Saved and published." };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return { ok: false, error: "That URL slug is already in use. Choose another." };
    console.error(e);
    return { ok: false, error: "Could not save. Please try again." };
  }
}

export async function deleteRecord(col: string, id: string): Promise<ActionResult> {
  const me = await requireUser();
  const def = COLLECTION_MAP[col];
  if (!def) return { ok: false, error: "Unknown collection." };
  const rec = await delegate(def.model).delete({ where: { id } });
  await audit(me, `delete-${col}`, String(rec[def.titleField] ?? id));
  refreshSite();
  revalidatePath(`/admin/c/${col}`);
  return { ok: true };
}

/* ───────── Inquiries ───────── */

const STATUSES = ["NEW", "IN_PROGRESS", "RESOLVED", "ARCHIVED"] as const;

export async function updateInquiry(id: string, status: string, notes: string): Promise<ActionResult> {
  const me = await requireUser();
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) return { ok: false, error: "Invalid status." };
  await prisma.inquiry.update({ where: { id }, data: { status: status as (typeof STATUSES)[number], notes: notes.slice(0, 10000) } });
  await audit(me, "update-inquiry", id);
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Inquiry updated." };
}

export async function deleteInquiry(id: string): Promise<ActionResult> {
  const me = await requireAdmin();
  await prisma.inquiry.delete({ where: { id } });
  await audit(me, "delete-inquiry", id);
  revalidatePath("/admin", "layout");
  return { ok: true };
}

/* ───────── Media ───────── */

export async function listMedia(kind: "image" | "file") {
  await requireUser();
  return prisma.media.findMany({
    where: kind === "image" ? { mime: { startsWith: "image/" } } : {},
    orderBy: { createdAt: "desc" },
    take: 200,
    select: { id: true, url: true, filename: true, mime: true, alt: true, size: true },
  });
}

export async function updateMediaAlt(id: string, alt: string): Promise<ActionResult> {
  await requireUser();
  await prisma.media.update({ where: { id }, data: { alt: alt.slice(0, 300) } });
  revalidatePath("/admin/media");
  return { ok: true };
}

export async function deleteMedia(id: string): Promise<ActionResult> {
  const me = await requireUser();
  const m = await prisma.media.delete({ where: { id } });
  await deleteStored(m.url);
  await audit(me, "delete-media", m.filename);
  revalidatePath("/admin/media");
  return { ok: true };
}

/* ───────── Users (administrators only) ───────── */

export async function createUser(_: unknown, fd: FormData): Promise<ActionResult> {
  const me = await requireAdmin();
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const name = String(fd.get("name") ?? "").trim();
  const role = fd.get("role") === "ADMIN" ? "ADMIN" : "EDITOR";
  const password = String(fd.get("password") ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Enter a valid email address." };
  if (name.length < 2) return { ok: false, error: "Enter the person's name." };
  const weak = validatePassword(password);
  if (weak) return { ok: false, error: weak };
  try {
    await prisma.user.create({ data: { email, name, role, passwordHash: await hashPassword(password) } });
  } catch {
    return { ok: false, error: "A user with that email already exists." };
  }
  await audit(me, "create-user", email);
  revalidatePath("/admin/users");
  return { ok: true, message: `Created ${email}. Share the temporary password securely.` };
}

export async function setUserState(id: string, patch: { active?: boolean; role?: "ADMIN" | "EDITOR" }): Promise<ActionResult> {
  const me = await requireAdmin();
  if (id === me.id) return { ok: false, error: "You cannot change your own role or status." };
  if (patch.active === false || patch.role === "EDITOR") {
    const admins = await prisma.user.count({ where: { role: "ADMIN", active: true, id: { not: id } } });
    if (admins === 0) return { ok: false, error: "At least one active administrator is required." };
  }
  const u = await prisma.user.update({ where: { id }, data: { ...patch, tokenVersion: { increment: 1 } } });
  await audit(me, "update-user", u.email);
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function resetUserPassword(id: string, password: string): Promise<ActionResult> {
  const me = await requireAdmin();
  const weak = validatePassword(password);
  if (weak) return { ok: false, error: weak };
  const u = await prisma.user.update({ where: { id }, data: { passwordHash: await hashPassword(password), tokenVersion: { increment: 1 } } });
  await audit(me, "reset-password", u.email);
  return { ok: true, message: "Password reset. The user has been signed out everywhere." };
}

export async function deleteUser(id: string): Promise<ActionResult> {
  const me = await requireAdmin();
  if (id === me.id) return { ok: false, error: "You cannot delete your own account." };
  const target = await prisma.user.findUniqueOrThrow({ where: { id } });
  if (target.role === "ADMIN" && (await prisma.user.count({ where: { role: "ADMIN", active: true } })) <= 1) return { ok: false, error: "At least one active administrator is required." };
  await prisma.user.delete({ where: { id } });
  await audit(me, "delete-user", target.email);
  revalidatePath("/admin/users");
  return { ok: true };
}
