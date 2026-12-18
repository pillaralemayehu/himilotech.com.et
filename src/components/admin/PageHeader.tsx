import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function PageHeader({ title, description, back, actions }: { title: string; description?: string; back?: { href: string; label: string }; actions?: React.ReactNode }) {
  return (
    <div className="mb-8">
      {back && <Link href={back.href} className="mb-3 inline-flex items-center gap-1 text-sm text-mute hover:text-ink"><ChevronLeft className="h-4 w-4" />{back.label}</Link>}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[1.9rem] font-semibold tracking-tight">{title}</h1>
          {description && <p className="mt-1.5 max-w-2xl text-[15px] text-mute">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}
