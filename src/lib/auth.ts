import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "./db";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession, verifySession } from "./session";

export type AdminUser = { id: string; email: string; name: string; role: "ADMIN" | "EDITOR" };

/** Validates the session cookie *and* that the user still exists, is active and has not rotated their credentials. */
export async function getCurrentUser(): Promise<AdminUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const s = await verifySession(token);
  if (!s) return null;
  const u = await prisma.user.findUnique({ where: { id: s.sub } });
  if (!u || !u.active || u.tokenVersion !== s.v) return null;
  return { id: u.id, email: u.email, name: u.name, role: u.role };
}

export async function requireUser(): Promise<AdminUser> {
  const u = await getCurrentUser();
  if (!u) redirect("/admin/login");
  return u;
}

export async function requireAdmin(): Promise<AdminUser> {
  const u = await requireUser();
  if (u.role !== "ADMIN") redirect("/admin?denied=1");
  return u;
}

export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim();
}

export function hashIp(ip: string) {
  return createHash("sha256").update(`${process.env.AUTH_SECRET ?? ""}:${ip}`).digest("hex").slice(0, 32);
}

let dummyHash: string | undefined;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;

export async function attemptLogin(emailRaw: string, password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const email = emailRaw.trim().toLowerCase();
  const ipKey = `ip:${hashIp(await clientIp())}`;
  const emailKey = `em:${email}`;
  const since = new Date(Date.now() - WINDOW_MS);

  const fails = await prisma.loginAttempt.count({ where: { key: { in: [ipKey, emailKey] }, success: false, createdAt: { gte: since } } });
  if (fails >= MAX_FAILS * 2) return { ok: false, error: "Too many failed attempts. Please wait 15 minutes and try again." };

  const user = await prisma.user.findUnique({ where: { email } });
  // Always run bcrypt to keep response timing similar for unknown emails.
  dummyHash ??= await bcrypt.hash("timing-equaliser", 12);
  const valid = await bcrypt.compare(password, user?.passwordHash ?? dummyHash);

  if (!user || !user.active || !valid) {
    await prisma.loginAttempt.createMany({ data: [{ key: ipKey, success: false }, { key: emailKey, success: false }] });
    return { ok: false, error: "Incorrect email or password." };
  }

  await prisma.$transaction([
    prisma.loginAttempt.create({ data: { key: emailKey, success: true } }),
    prisma.loginAttempt.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 7 * 24 * 3600 * 1000) } } }),
    prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } }),
  ]);

  const token = await signSession({ sub: user.id, email: user.email, role: user.role, v: user.tokenVersion });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  return { ok: true };
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
}

export function validatePassword(pw: string): string | null {
  if (pw.length < 12) return "Password must be at least 12 characters.";
  if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) return "Password must include upper-case, lower-case letters and a number.";
  return null;
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 12);

export async function audit(user: AdminUser, action: string, target: string) {
  try {
    await prisma.auditLog.create({ data: { userEmail: user.email, action, target } });
  } catch {
    /* auditing must never break a save */
  }
}
