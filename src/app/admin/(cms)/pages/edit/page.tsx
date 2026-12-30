import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { savePage } from "@/app/admin/content-actions";
import { Card, Field, PageHeader, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";
import { PAGE_REGISTRY } from "@/lib/page-registry";
import { FaqEditor } from "@/components/admin/FaqEditor";
import { ListEditor } from "@/components/admin/ListEditor";
import { productContent } from "@/lib/product-content";
import { products } from "@/lib/site";
import { defaultFaq } from "@/lib/faqs";
import { services } from "@/lib/site";
import { DEFAULT_SERVICE_STATS } from "@/lib/service-stats";

export default async function EditPage({ searchParams }: PageProps<"/admin/pages/edit">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const sp = await searchParams;
  const path = String(sp.path ?? "");
  const entry = PAGE_REGISTRY.find((p) => p.path === path);
  if (!entry) notFound();
  const { data: row } = await db.from("pages").select("*").eq("path", path).maybeSingle();
  const sec = (row?.sections ?? {}) as Record<string, string>;
  const designedFaq = defaultFaq(path);
  const productSlug = path.match(/^\/products\/([\w-]+)$/)?.[1];
  const designedFeatures = productSlug ? productContent[productSlug]?.features ?? [] : null;
  const productDef = productSlug ? products.find((x) => x.slug === productSlug) : undefined;
  const savedScreens = (row?.sections as { screens?: { src: string; caption: string }[] } | null)?.screens;
  const screensNow = productDef ? (Array.isArray(savedScreens) ? savedScreens : productDef.screens) : [];
  const savedFeatures = ((row?.sections as { features?: string[] } | null)?.features ?? []) as string[];
  const isService = services.some((x) => `/services/${x.slug}` === path);
  const raw = (row?.sections ?? {}) as { stats?: { value: string; label: string }[]; stats_hidden?: boolean };
  const svcStats = raw.stats?.length ? raw.stats : DEFAULT_SERVICE_STATS.stats;
  const iconUrl = sec.icon ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${sec.icon}` : null;
  const savedFaq = ((row?.sections as { faq?: { q: string; a: string }[] } | null)?.faq ?? []) as { q: string; a: string }[];
  const img = sec.hero_image ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${sec.hero_image}` : null;

  return (
    <>
      <PageHeader title={entry.name} crumbs={[{ label: "Pages", href: "/admin/pages" }, { label: entry.name }]}>
        <a href={path} target="_blank" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">View page</a>
      </PageHeader>
      {sp.saved && (
        <p className="flex items-center gap-2 rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]">
          <CheckCircle2 className="size-4" /> Saved. {row?.status === "published" ? "The page is updated." : "Set the status to Published to show your edits."}
        </p>
      )}
      <form action={savePage} className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <input type="hidden" name="path" value={path} />
        <input type="hidden" name="title" value={entry.name} />
        <Card title="Hero">
          <div className="flex flex-col gap-5">
            <p className="text-sm text-muted">Leave a field empty to keep the designed copy shown as the placeholder.</p>
            <Field label="Eyebrow (small label above the headline)"><input name="eyebrow" defaultValue={sec.eyebrow ?? ""} className={input} /></Field>
            <Field label="Headline"><textarea name="headline" rows={2} defaultValue={sec.headline ?? ""} placeholder={entry.headline} className={`${input} text-lg font-semibold`} /></Field>
            <Field label="Intro"><textarea name="intro" rows={4} defaultValue={sec.intro ?? ""} placeholder={entry.intro} className={input} /></Field>
            <Field
              label="Hero image"
              hint={
                path === "/"
                  ? "Replaces the photo at the top of the home page. Upload 2400 × 1040 px (shown at 1200 × 520). On phones it is cropped to 4:3 from the centre, so keep people and key detail in the middle. JPG or WebP, max 4 MB."
                  : "Replaces the photo at the top of this page. Upload 2400 × 960 px (shown at 1200 × 480). On phones it is cropped to 4:3 from the centre, so keep people and key detail in the middle. JPG or WebP, max 4 MB."
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {img && <img src={img} alt="" className="aspect-[16/7] w-full rounded-xl object-cover" />}
              <input name="cover_file" type="file" accept="image/*" className={input} />
            </Field>
            {img && (
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="remove_image" className="accent-brand-blue" /> Remove this image and use the designed photo</label>
            )}
            <Field label="Image description (alt text)"><input name="cover_alt" defaultValue={sec.hero_alt ?? ""} className={input} /></Field>
          </div>
        </Card>
        {isService && (
          <Card title="Service icon" className="xl:col-start-1">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted">Shown on this service&apos;s card in the &ldquo;What We Have to Offer&rdquo; section of the home page.</p>
              <div className="flex items-center gap-4">
                {iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={iconUrl} alt="" className="size-14 rounded-xl border border-line object-contain" />
                ) : (
                  <span className="grid size-14 place-items-center rounded-xl bg-surface text-xs text-muted">Default</span>
                )}
                <Field label="Upload icon" hint="Square SVG or PNG with a transparent background, at least 192 × 192 px. Shown at 48 × 48 px.">
                  <input name="icon_file" type="file" accept="image/svg+xml,image/png,image/webp" className={input} />
                </Field>
              </div>
              {iconUrl && (
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="remove_icon" className="accent-brand-blue" /> Remove this icon and use the default</label>
              )}
            </div>
          </Card>
        )}
        {isService && (
          <Card title="Numbers section" className="xl:col-start-1">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted">The blue band of numbers below the overview on this service page.</p>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" name="stats_hidden" defaultChecked={raw.stats_hidden === true} className="accent-brand-blue" /> Hide this section
              </label>
              <Field label="Title"><input name="stats_title" defaultValue={sec.stats_title ?? ""} placeholder={DEFAULT_SERVICE_STATS.title} className={input} /></Field>
              <Field label="Intro (optional)"><textarea name="stats_intro" rows={2} defaultValue={sec.stats_intro ?? ""} className={input} /></Field>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium">Numbers</p>
                <p className="text-xs text-muted">Up to four. Leave a row empty to drop it.</p>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="grid grid-cols-[110px_1fr] gap-2">
                    <input name={`svc_stat_value_${i}`} defaultValue={svcStats[i]?.value ?? ""} placeholder="Number" aria-label={`Number ${i + 1}`} className={input} />
                    <input name={`svc_stat_label_${i}`} defaultValue={svcStats[i]?.label ?? ""} placeholder="What it counts" aria-label={`Label ${i + 1}`} className={input} />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
        {productDef && (
          <Card title="Product screens" className="xl:col-start-1">
            <div className="flex flex-col gap-4">
              <input type="hidden" name="screens_form" value="1" />
              <input type="hidden" name="screen_count" value={screensNow.length} />
              <p className="text-sm text-muted">
                The &ldquo;See the product&rdquo; screenshots. Upload 2400 × 1500 px (16:10) PNG or JPG, max 4 MB. The top of the image is kept if it has to be cropped. Upload one or two images per save (4 MB in total).
              </p>
              {screensNow.length === 0 && <p className="text-sm text-muted">No screens. The section is hidden until you add one.</p>}
              {screensNow.map((sc, i) => (
                <div key={sc.src + i} className="grid gap-3 rounded-xl border border-line p-3 sm:grid-cols-[160px_1fr]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sc.src} alt="" className="aspect-[1.6] w-full rounded-lg border border-line object-cover object-top" />
                  <div className="flex flex-col gap-2">
                    <input type="hidden" name={`screen_src_${i}`} value={sc.src} />
                    <Field label="Caption"><input name={`screen_caption_${i}`} defaultValue={sc.caption} className={input} /></Field>
                    <div className="flex flex-wrap items-end gap-4">
                      <Field label="Order"><input name={`screen_order_${i}`} type="number" defaultValue={i + 1} className={`${input} w-24`} /></Field>
                      <Field label="Replace image"><input name={`screen_file_${i}`} type="file" accept="image/*" className={input} /></Field>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-[#b42318]"><input type="checkbox" name={`screen_remove_${i}`} className="accent-[#b42318]" /> Remove this screen</label>
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-3 rounded-xl border border-dashed border-line p-3">
                <p className="text-sm font-medium">Add screens</p>
                {[0, 1].map((k) => (
                  <div key={k} className="grid gap-2 sm:grid-cols-2">
                    <input name={`screen_new_file_${k}`} type="file" accept="image/*" aria-label={`New screen ${k + 1}`} className={input} />
                    <input name={`screen_new_caption_${k}`} placeholder="Caption, e.g. Patient queue" aria-label={`New screen ${k + 1} caption`} className={input} />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
        {designedFeatures && (
          <Card title="Key features" className="xl:col-start-1">
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted">The &ldquo;What the product covers&rdquo; list on this product page. Keep each item short. Delete every item to hide the section.</p>
              <ListEditor name="features_json" initial={savedFeatures} defaults={designedFeatures} itemLabel="Feature" />
            </div>
          </Card>
        )}
        {designedFaq && (
          <Card title="Frequently asked questions" className="xl:col-start-1">
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted">Edit, add, delete or reorder the questions shown at the bottom of this page. Save to update the page.</p>
              <FaqEditor initial={savedFaq} defaults={designedFaq} />
            </div>
          </Card>
        )}
        <div className="flex flex-col gap-6 xl:col-start-2 xl:row-span-2 xl:row-start-1">
          <Card title="Publishing">
            <div className="flex flex-col gap-4">
              <Field label="Status">
                <select name="status" defaultValue={row?.status ?? "published"} className={input}>
                  <option value="published">Published (live)</option>
                  <option value="draft">Draft (not shown)</option>
                </select>
              </Field>
              <button className="rounded-full bg-brand-blue py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Save</button>
            </div>
          </Card>
          <Card title="Search and sharing">
            <div className="flex flex-col gap-4">
              <Field label="SEO title" hint="Shown in Google and browser tabs."><input name="seo_title" defaultValue={row?.seo_title ?? ""} className={input} /></Field>
              <Field label="Meta description" hint="Up to 160 characters."><textarea name="seo_description" rows={3} maxLength={160} defaultValue={row?.seo_description ?? ""} className={input} /></Field>
            </div>
          </Card>
        </div>
      </form>
    </>
  );
}
