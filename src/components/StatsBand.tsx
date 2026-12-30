import { SectionHeading } from "@/components/ui";
import { getPageOverride } from "@/lib/page-overrides";
import { DEFAULT_SERVICE_STATS } from "@/lib/service-stats";

/** Blue numbers band on a service page. Edited, or hidden, in CMS → Pages → (service). */
export async function StatsBand({ path }: { path: string }) {
  const o = await getPageOverride(path);
  if (o.statsHidden) return null;
  const stats = o.stats ?? DEFAULT_SERVICE_STATS.stats;
  const title = o.statsTitle ?? DEFAULT_SERVICE_STATS.title;
  const intro = o.statsIntro ?? (DEFAULT_SERVICE_STATS.intro || undefined);
  return (
    <section className="section bg-brand-blue text-white">
      <div className="container-site flex flex-col gap-10 md:gap-12">
        <SectionHeading light title={title} intro={intro} />
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 border-t border-white/25 pt-5">
              <dt className="order-last text-sm text-white/80">{s.label}</dt>
              <dd className="text-[32px] font-semibold md:text-[44px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
