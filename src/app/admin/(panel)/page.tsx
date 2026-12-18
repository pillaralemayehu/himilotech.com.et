import Link from "next/link";
import { ArrowRight, Inbox, Newspaper, PanelsTopLeft, Wrench } from "lucide-react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge, TypeBadge } from "@/components/admin/badges";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser();
  const { denied } = await searchParams;
  const [newC, openC, total, services, posts, recent] = await Promise.all([
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.inquiry.count({ where: { status: "IN_PROGRESS" } }),
    prisma.inquiry.count(),
    prisma.service.count({ where: { published: true } }),
    prisma.post.count({ where: { published: true } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);
  const stats = [
    { label: "New inquiries", value: newC, href: "/admin/inquiries?status=NEW", icon: Inbox, hl: newC > 0 },
    { label: "In progress", value: openC, href: "/admin/inquiries?status=IN_PROGRESS", icon: Inbox },
    { label: "Published services", value: services, href: "/admin/c/services", icon: Wrench },
    { label: "Published articles", value: posts, href: "/admin/c/posts", icon: Newspaper },
  ];
  return (
    <>
      <PageHeader title={`Welcome back, ${user.name.split(" ")[0]}`} description="Manage the website's content and respond to inquiries. Changes are published as soon as you save." />
      {denied && <p className="mb-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">That area is only available to administrators.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`rounded-2xl border p-5 transition hover:border-ink ${s.hl ? "border-gold bg-gold/10" : "border-stone bg-white/70"}`}>
            <s.icon className="h-5 w-5 text-gold-deep" />
            <p className="mt-4 font-display text-3xl font-semibold">{s.value}</p>
            <p className="text-sm text-mute">{s.label}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border border-stone bg-white/70">
          <div className="flex items-center justify-between border-b border-stone px-5 py-4">
            <h2 className="font-display font-semibold">Latest inquiries <span className="font-normal text-mute">({total} total)</span></h2>
            <Link href="/admin/inquiries" className="inline-flex items-center gap-1 text-sm font-semibold">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="divide-y divide-stone">
            {recent.length === 0 && <li className="px-5 py-8 text-sm text-mute">No inquiries yet. They will appear here when visitors use the contact, project or careers forms.</li>}
            {recent.map((i) => (
              <li key={i.id}>
                <Link href={`/admin/inquiries/${i.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3.5 hover:bg-sand/50">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{i.name} {i.company && <span className="font-normal text-mute">· {i.company}</span>}</span>
                    <span className="block truncate text-sm text-mute">{i.message}</span>
                  </span>
                  <TypeBadge type={i.type} />
                  <StatusBadge status={i.status} />
                  <span className="w-24 text-right text-xs text-mute">{formatDate(i.createdAt, { day: "numeric", month: "short" })}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-stone bg-white/70 p-5">
          <h2 className="font-display font-semibold">Quick actions</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {[
              ["/admin/c/posts/new", "Write a news article"],
              ["/admin/content/home.hero", "Edit the home page hero"],
              ["/admin/content/site.settings", "Update contact details"],
              ["/admin/c/careers/new", "Post a job opening"],
              ["/admin/media", "Upload images and documents"],
            ].map(([h, l]) => (
              <li key={h}><Link href={h} className="flex items-center justify-between rounded-lg border border-stone bg-white px-4 py-3 font-semibold hover:border-ink">{l}<ArrowRight className="h-4 w-4 text-gold-deep" /></Link></li>
            ))}
          </ul>
          <Link href="/admin/content" className="mt-5 flex items-center gap-2 text-sm text-mute hover:text-ink"><PanelsTopLeft className="h-4 w-4" /> All editable page sections</Link>
        </section>
      </div>
    </>
  );
}
