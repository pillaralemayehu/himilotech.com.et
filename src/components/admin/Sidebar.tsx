"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BriefcaseBusiness, ExternalLink, FileText, FolderKanban, History, ImageIcon, Inbox, LayoutDashboard, LogOut, Menu, Newspaper, PanelsTopLeft, Settings, UserRound, Users, Wrench, X } from "lucide-react";
import { Emblem } from "@/components/site/Emblem";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox, badge: true },
  { section: "Website" },
  { href: "/admin/content", label: "Page content", icon: PanelsTopLeft },
  { href: "/admin/c/services", label: "Services", icon: Wrench },
  { href: "/admin/c/work", label: "Case studies", icon: FolderKanban },
  { href: "/admin/c/posts", label: "News & articles", icon: Newspaper },
  { href: "/admin/c/resources", label: "Resources", icon: FileText },
  { href: "/admin/c/team", label: "Team", icon: Users },
  { href: "/admin/c/careers", label: "Careers", icon: BriefcaseBusiness },
  { href: "/admin/media", label: "Media library", icon: ImageIcon },
  { section: "Administration", adminOnly: true },
  { href: "/admin/users", label: "Users", icon: Settings, adminOnly: true },
  { href: "/admin/activity", label: "Activity log", icon: History, adminOnly: true },
] as const;

export function Sidebar({ user, newCount, logout }: { user: { name: string; email: string; role: string }; newCount: number; logout: () => Promise<void> }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isAdmin = user.role === "ADMIN";
  const body = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="flex items-center gap-3 px-5 py-6">
        <Emblem className="h-9 w-9" ink="#F7F4EC" knock="#0E0F0C" />
        <span className="leading-tight">
          <span className="block font-display font-semibold text-ivory">HimiloX CMS</span>
          <span className="text-xs text-ivory/50">Technologies PLC</span>
        </span>
      </Link>
      <nav className="flex-1 overflow-y-auto px-3" aria-label="CMS">
        <ul className="grid gap-0.5">
          {NAV.filter((n) => !("adminOnly" in n && n.adminOnly) || isAdmin).map((n, i) =>
            "section" in n ? (
              <li key={i} className="px-3 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/35">{n.section}</li>
            ) : (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] transition-colors",
                    ("exact" in n && n.exact ? path === n.href : path.startsWith(n.href)) ? "bg-ivory/10 text-ivory" : "text-ivory/60 hover:bg-ivory/5 hover:text-ivory",
                  )}
                >
                  <n.icon className="h-4 w-4" aria-hidden="true" />
                  {n.label}
                  {"badge" in n && n.badge && newCount > 0 && <span className="ml-auto rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-ink">{newCount}</span>}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
      <div className="border-t border-ivory/10 p-3">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] text-ivory/60 hover:text-ivory"><ExternalLink className="h-4 w-4" />View website</a>
        <Link href="/admin/account" className="flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] text-ivory/60 hover:text-ivory">
          <UserRound className="h-4 w-4" />
          <span className="min-w-0"><span className="block truncate text-ivory/80">{user.name}</span><span className="block truncate text-xs">{user.role.toLowerCase()}</span></span>
        </Link>
        <form action={logout}>
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[14px] text-ivory/60 hover:text-ivory"><LogOut className="h-4 w-4" />Sign out</button>
        </form>
      </div>
    </div>
  );
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-ink lg:block">{body}</aside>
      <div className="sticky top-0 z-30 flex items-center justify-between bg-ink px-4 py-3 lg:hidden">
        <span className="font-display font-semibold text-ivory">HimiloX CMS</span>
        <button onClick={() => setOpen(true)} className="text-ivory" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-ink">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 text-ivory" aria-label="Close menu"><X className="h-5 w-5" /></button>
            {body}
          </aside>
        </div>
      )}
    </>
  );
}
