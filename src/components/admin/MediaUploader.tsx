"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { browserClient } from "@/lib/supabase/client";
import { refreshMedia } from "@/app/admin/admin-actions";

/** Uploads straight from the browser to Supabase Storage (signed-in editors only, enforced by RLS). */
export function MediaUploader() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [folder, setFolder] = useState("library");

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setMsg(null);
    const db = browserClient();
    let ok = 0;
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      const path = `${folder}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
      const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type });
      if (error) {
        setMsg(`Couldn't upload ${file.name}: ${error.message}`);
        continue;
      }
      await db.from("media").insert({ path, folder });
      ok++;
    }
    setBusy(false);
    if (ok) await refreshMedia();
    if (ok) setMsg(`${ok} image${ok > 1 ? "s" : ""} uploaded.`);
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-3">
    <label className="flex items-center gap-3 text-sm font-medium">
      Upload to
      <select value={folder} onChange={(e) => setFolder(e.target.value)} className="rounded-xl border border-line bg-white px-3 py-2 text-sm">
        <option value="library">General library</option>
        <option value="clients">Client logos (shown in “Trusted by” rows)</option>
        <option value="badges">Badges (NDPR badge in the footer)</option>
      </select>
    </label>
    <label
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        upload(e.dataTransfer.files);
      }}
      className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-white px-6 py-10 text-center hover:border-brand-blue"
    >
      <UploadCloud className="size-7 text-brand-blue" aria-hidden />
      <span className="font-medium">{busy ? "Uploading…" : "Drop images here or click to upload"}</span>
      <span className="text-xs text-muted">JPG, PNG, WebP or SVG</span>
      {msg && <span className="text-sm text-ink">{msg}</span>}
      <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => upload(e.target.files)} />
    </label>
    </div>
  );
}
