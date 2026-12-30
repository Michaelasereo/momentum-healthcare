import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { saveHome } from "@/app/admin/content-actions";
import { SectionOrder } from "@/components/admin/SectionOrder";
import { Card, Field, PageHeader, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";
import { getSettingsFresh, HOME_SECTIONS } from "@/lib/settings";

export default async function HomeEditor({ searchParams }: PageProps<"/admin/home">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const saved = (await searchParams).saved === "1";
  const st = await getSettingsFresh(db);
  const stats = [0, 1, 2, 3].map((i) => st.stats[i] ?? { value: "", label: "" });

  return (
    <>
      <PageHeader title="Home page" intro="Arrange the sections and edit the About Momentum section and its numbers.">
        <Link href="/" target="_blank" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">View home page</Link>
      </PageHeader>
      {saved && (
        <p className="flex items-center gap-2 rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]">
          <CheckCircle2 className="size-4" /> Saved. The home page is updated.
        </p>
      )}
      <p className="text-sm text-muted">
        The hero headline, intro and image are edited under <Link href="/admin/pages/edit?path=%2F" className="font-medium text-brand-blue underline">Pages → Home</Link>.
      </p>
      <form action={saveHome} className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card title="Section order">
          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted">Drag a section, or use the arrows, to change its position. Use the eye to hide or show it.</p>
            <SectionOrder labels={HOME_SECTIONS} initialOrder={st.homeOrder} initialHidden={st.homeHidden} />
          </div>
        </Card>
        <Card title="About Momentum and numbers">
          <div className="flex flex-col gap-4">
            <Field label="Small label above the title"><input name="about_eyebrow" defaultValue={st.homeAbout.eyebrow} className={input} /></Field>
            <Field label="Title"><input name="about_title" defaultValue={st.homeAbout.title} className={`${input} font-semibold`} /></Field>
            <Field label="Intro"><textarea name="about_intro" rows={4} defaultValue={st.homeAbout.intro} className={input} /></Field>
            <Field label="Button text" hint="The button links to the About Us page."><input name="about_button" defaultValue={st.homeAbout.buttonLabel} className={input} /></Field>
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">Numbers</p>
              <p className="text-xs text-muted">Up to four. Leave a row empty to hide it. e.g. &ldquo;120+&rdquo; and &ldquo;Clients served&rdquo;.</p>
              {stats.map((x, i) => (
                <div key={i} className="grid grid-cols-[110px_1fr] gap-2">
                  <input name={`stat_value_${i}`} defaultValue={x.value} placeholder="Number" aria-label={`Number ${i + 1}`} className={input} />
                  <input name={`stat_label_${i}`} defaultValue={x.label} placeholder="What it counts" aria-label={`Label ${i + 1}`} className={input} />
                </div>
              ))}
            </div>
          </div>
        </Card>
        <div className="xl:col-span-2">
          <button className="rounded-full bg-brand-blue px-6 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Save home page</button>
        </div>
      </form>
    </>
  );
}
