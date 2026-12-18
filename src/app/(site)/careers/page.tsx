import { getBlock, getJobs, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { IconBadge, Markdown, PageHero, SectionHeading } from "@/components/site/ui";
import { JobRow } from "@/components/site/cards";
import { Reveal } from "@/components/site/Reveal";
import { InquiryForm } from "@/components/site/InquiryForm";

export async function generateMetadata() {
  const b = await getBlock("careers.index");
  return pageMeta({ title: "Careers", description: b.intro, path: "/careers" });
}

export default async function CareersPage() {
  const [b, jobs] = await Promise.all([getBlock("careers.index"), getJobs()]);
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Careers" }]} />
      <section className="py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Life at HimiloX</p>
            <Markdown className="mt-5">{b.culture}</Markdown>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {(b.perks as Blk[]).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="card group">
                <IconBadge name={p.icon} />
                <h3 className="mt-5 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] text-mute">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="openings" className="border-t border-line bg-sand py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Open roles" title={jobs.length ? `${jobs.length} open position${jobs.length > 1 ? "s" : ""}` : "No open roles right now"} />
          {jobs.length ? <div className="border-t border-line">{jobs.map((j) => <JobRow key={j.id} j={j} />)}</div> : <p className="max-w-xl text-mute">{b.noOpenings}</p>}
        </div>
      </section>
      <section id="apply" className="py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="General application" title="Don't see your role?" intro="Tell us about yourself and what you would like to work on. We read every application." className="!mb-0" />
          <div className="rounded-3xl border border-line bg-white/70 p-8 md:p-10">
            <InquiryForm variant="CAREER" success="Thank you for applying. Our team reviews every application and will be in touch if there is a fit." submitLabel="Send application" />
          </div>
        </div>
      </section>
    </>
  );
}
