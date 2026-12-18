/* Usage: npm run admin:create -- you@company.com "Full Name" [ADMIN|EDITOR]
   You will be prompted for a password (not echoed to shell history). */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { createInterface } from "readline";

const prisma = new PrismaClient();

function ask(q: string): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((res) => rl.question(q, (a) => { rl.close(); res(a); }));
}

async function main() {
  const [email, name = "Administrator", role = "ADMIN"] = process.argv.slice(2);
  if (!email) throw new Error('Usage: npm run admin:create -- you@company.com "Full Name" [ADMIN|EDITOR]');
  const pw = process.env.ADMIN_PASSWORD || (await ask("Password (12+ chars, upper, lower, number): "));
  if (pw.length < 12 || !/[a-z]/.test(pw) || !/[A-Z]/.test(pw) || !/\d/.test(pw)) throw new Error("Password is too weak.");
  const r = role.toUpperCase() === "EDITOR" ? "EDITOR" : "ADMIN";
  const passwordHash = await bcrypt.hash(pw, 12);
  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: { passwordHash, name, role: r, active: true, tokenVersion: { increment: 1 } },
    create: { email: email.toLowerCase(), name, role: r, passwordHash },
  });
  console.log(`Saved ${r} ${email}`);
}
main().catch((e) => { console.error(e.message); process.exit(1); }).finally(() => prisma.$disconnect());
