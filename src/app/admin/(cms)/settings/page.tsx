import { CheckCircle2 } from "lucide-react";
import { saveSettings } from "@/app/admin/content-actions";
import { Card, Field, PageHeader, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";
import { DEFAULT_SETTINGS, type Settings } from "@/lib/settings";

export default async function SettingsPage({ searchParams }: PageProps<"/admin/settings">) {
  const { db } = await requireStaff(["admin"]);
  const saved = (await searchParams).saved === "1";
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const d = { ...DEFAULT_SETTINGS, ...((data?.data ?? {}) as Partial<Settings>) };
  const socials = { ...DEFAULT_SETTINGS.socials, ...d.socials };
  const stats = d.stats?.length ? d.stats : DEFAULT_SETTINGS.stats;
  return (
    <>
      <PageHeader title="Settings" intro="Contact details, booking, social links and the numbers on the home page." />
      {saved && <p className="flex items-center gap-2 rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]"><CheckCircle2 className="size-4" /> Settings saved. The website is updated.</p>}
      <form action={saveSettings} className="grid gap-6 xl:grid-cols-2">
        <Card title="Contact details">
          <div className="flex flex-col gap-4">
            <Field label="Email"><input name="email" type="email" defaultValue={d.email} className={input} /></Field>
            <Field label="Phone"><input name="phone" defaultValue={d.phone} className={input} /></Field>
            <Field label="Office address" hint="Also used for the map on the Contact page."><input name="address" defaultValue={d.address} className={input} /></Field>
            <Field label="Opening hours"><input name="hours" defaultValue={d.hours} className={input} /></Field>
          </div>
        </Card>
        <Card title="Booking">
          <Field label="Calendly booking link" hint="Your custom Calendly page, e.g. https://calendly.com/momentum/demo. Shown on Contact and Request a Demo.">
            <input name="calendlyUrl" type="url" defaultValue={d.calendlyUrl} className={input} />
          </Field>
        </Card>
        <Card title="Social links">
          <div className="flex flex-col gap-4">
            {(["facebook", "x", "linkedin", "tiktok", "instagram"] as const).map((k) => (
              <Field key={k} label={k === "x" ? "X" : k[0].toUpperCase() + k.slice(1)}><input name={k} type="url" defaultValue={socials[k]} className={input} /></Field>
            ))}
          </div>
        </Card>
        <Card title="Home page numbers">
          <div className="flex flex-col gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="grid grid-cols-[110px_1fr] gap-2">
                <input name={`stat_value_${i}`} defaultValue={stats[i]?.value ?? ""} placeholder="e.g. 120+" className={input} />
                <input name={`stat_label_${i}`} defaultValue={stats[i]?.label ?? ""} placeholder="What it counts" className={input} />
              </div>
            ))}
          </div>
        </Card>
        <div className="xl:col-span-2">
          <button className="rounded-full bg-brand-blue px-6 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Save settings</button>
        </div>
      </form>
    </>
  );
}
