import type { Metadata } from "next";

export const metadata: Metadata = { title: "HimiloX CMS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-sand/50 text-ink">{children}</div>;
}
