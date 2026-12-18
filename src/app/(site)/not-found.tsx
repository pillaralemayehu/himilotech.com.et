import Link from "next/link";
import { Emblem } from "@/components/site/Emblem";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-sand py-32">
      <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="h-display mt-5">This page has moved or never existed</h1>
          <p className="lead mt-6 max-w-xl">The link may be out of date. Try one of these instead.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="btn-ink">Home</Link>
            <Link href="/services" className="btn-ghost">Services</Link>
            <Link href="/contact" className="btn-ghost">Contact</Link>
          </div>
        </div>
        <Emblem className="mx-auto h-56 w-56 opacity-90" ink="#0E0F0C" knock="#EFE9DC" />
      </div>
    </section>
  );
}
