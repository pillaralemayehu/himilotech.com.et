import { notFound } from "next/navigation";
import { Check, MapPin, Briefcase, Users } from "lucide-react";
import { getJob } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { Markdown, PageHero } from "@/components/site/ui";
import { InquiryForm } from "@/components/site/InquiryForm";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const j = await getJob((await params).slug);
  if (!j) return {};
  return pageMeta({ title: `${j.title} | Careers`, description: j.summary, path: `/careers/${j.slug}` });
}

export default async function JobPage({ params }: P) {
  const j = await getJob((await params).slug);
  if (!j) notFound();
  const ld = { "@context": "https://schema.org", "@type": "JobPosting", title: j.title, description: j.body, datePosted: j.createdAt.toISOString(), employmentType: j.type.toUpperCase().replace("-", "_"), hiringOrganization: { "@type": "Organization", name: "HimiloX Technologies PLC" }, jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" } } };
  return (
    <>
      <PageHero
        eyebrow={j.team}
        title={j.title}
        intro={j.summary}
        crumbs={[{ label: "Careers", href: "/careers" }, { label: j.title }]}
        meta={
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold-deep" aria-hidden="true" />{j.location}</li>
            <li className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-gold-deep" aria-hidden="true" />{j.type}</li>
            <li className="flex items-center gap-2"><Users className="h-4 w-4 text-gold-deep" aria-hidden="true" />{j.team}</li>
          </ul>
        }
      />
      <section className="py-20">
        <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Markdown>{j.body}</Markdown>
            {j.requirements.length > 0 && (
              <>
                <h2 className="mt-12 font-display text-2xl font-semibold">What you bring</h2>
                <ul className="mt-5 grid gap-3">{j.requirements.map((r) => <li key={r} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />{r}</li>)}</ul>
              </>
            )}
          </div>
          <div id="apply" className="h-fit rounded-3xl border border-line bg-white/70 p-8 lg:sticky lg:top-28">
            <h2 className="font-display text-xl font-semibold">Apply for this role</h2>
            <div className="mt-6"><InquiryForm variant="CAREER" defaults={{ subject: j.title }} success="Thank you for applying. We will review your application and reply within two weeks." submitLabel="Send application" /></div>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
