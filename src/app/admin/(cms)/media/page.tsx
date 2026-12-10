import { deleteMedia, saveMediaAlt } from "@/app/admin/admin-actions";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { CopyButton } from "@/components/admin/CopyButton";
import { Empty, PageHeader, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";

export default async function MediaLibrary() {
  const { db } = await requireStaff(["admin", "operations"]);
  const { data } = await db.from("media").select("*").order("created_at", { ascending: false }).limit(200);
  const url = (p: string) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${p}`;
  return (
    <>
      <PageHeader title="Media library" intro="Images used across the website. Add a description to every image for accessibility and SEO." />
      <MediaUploader />
      {data?.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {data.map((m) => (
            <li key={m.id} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url(m.path)} alt={m.alt ?? ""} className="aspect-[4/3] w-full rounded-xl bg-surface object-cover" loading="lazy" />
              <form action={saveMediaAlt} className="flex gap-2">
                <input type="hidden" name="id" value={m.id} />
                <input name="alt" defaultValue={m.alt ?? ""} placeholder="Describe the image" className={`${input} py-2`} />
                <button className="rounded-lg border border-line px-3 text-xs font-medium hover:border-brand-blue">Save</button>
              </form>
              <div className="flex items-center justify-between text-xs">
                <span className="truncate text-muted">{m.folder}</span>
                <div className="flex items-center gap-3">
                  <CopyButton text={url(m.path)} />
                  <form action={deleteMedia}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="path" value={m.path} />
                    <button className="font-medium text-brand-red">Delete</button>
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>No images yet. Upload the first ones above.</Empty>
      )}
    </>
  );
}
