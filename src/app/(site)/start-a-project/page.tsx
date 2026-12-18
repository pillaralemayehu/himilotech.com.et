import { getBlock, getServices, getSettings, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { InquiryForm } from "@/components/site/InquiryForm";
import { Reveal } from "@/components/site/Reveal";

export async function generateMetadata() {
  const b = await getBlock("start.page");
  return pageMeta({ title: "Start a project", description: b.intro, path: "/start-a-project" });
}

export default async function StartPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const [b, services, s] = await Promise.all([getBlock("start.page"), getServices(), getSettings()]);
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Start a project" }]} />
      <section className="py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal className="h-fit lg:sticky lg:top-28">
            <p className="eyebrow">What happens next</p>
            <ol className="mt-6 grid gap-6">
              {(b.steps as Blk[]).map((st, i) => (
                <li key={st.title} className="flex gap-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-gold">{i + 1}</span>
                  <div>
                    <h2 className="font-display text-lg font-semibold">{st.title}</h2>
                    <p className="mt-1 text-[15px] text-mute">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            {s.emails?.[0] && <p className="mt-10 text-sm text-mute">Prefer email? Write to <a className="font-semibold text-ink underline decoration-gold underline-offset-4" href={`mailto:${s.emails[0]}`}>{s.emails[0]}</a>.</p>}
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl border border-line bg-white/70 p-8 md:p-10">
            <InquiryForm
              variant="SERVICE_REQUEST"
              services={services.map((x) => x.title)}
              budgets={b.budgets}
              timelines={b.timelines}
              success={b.success}
              defaults={{ service }}
              submitLabel="Submit project brief"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
