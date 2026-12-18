import { NextResponse } from "next/server";
import type { InquiryStatus, InquiryType } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

const csv = (v: unknown) => {
  let s = v instanceof Date ? v.toISOString() : String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // prevent spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const sp = new URL(req.url).searchParams;
  const status = sp.get("status");
  const type = sp.get("type");
  const rows = await prisma.inquiry.findMany({
    where: { ...(status ? { status: status as InquiryStatus } : {}), ...(type ? { type: type as InquiryType } : {}) },
    orderBy: { createdAt: "desc" },
    take: 5000,
  });
  const cols = ["createdAt", "type", "status", "name", "email", "phone", "company", "service", "budget", "timeline", "subject", "message", "notes"] as const;
  const body = [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\r\n");
  return new NextResponse("﻿" + body, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="himilox-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" },
  });
}
