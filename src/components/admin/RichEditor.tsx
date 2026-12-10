"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Loader2, Minus, Pilcrow, Quote, Redo2, Undo2 } from "lucide-react";
import { uploadInlineImage } from "@/app/admin/admin-actions";

function Btn({ on, label, active, children, disabled }: { on: () => void; label: string; active?: boolean; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={on}
      disabled={disabled}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`grid size-8 place-items-center rounded-lg transition disabled:opacity-40 ${active ? "bg-tint-blue text-brand-blue" : "text-ink/70 hover:bg-surface"}`}
    >
      {children}
    </button>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const file = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const c = () => editor.chain().focus();

  const link = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link address (leave empty to remove the link)", prev ?? "https://");
    if (url === null) return;
    if (!url.trim()) c().extendMarkRange("link").unsetLink().run();
    else c().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const upload = async (f: File) => {
    setErr("");
    if (f.size > 4 * 1024 * 1024) return setErr("Images must be 4 MB or smaller.");
    setBusy(true);
    const fd = new FormData();
    fd.set("file", f);
    const alt = window.prompt("Describe the image for screen readers (alt text)", "") ?? "";
    fd.set("alt", alt);
    const res = await uploadInlineImage(fd);
    setBusy(false);
    if ("error" in res) return setErr(res.error);
    c().setImage({ src: res.url, alt }).run();
  };

  return (
    <div className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 border-b border-line bg-white px-2 py-1.5">
      <Btn label="Paragraph" on={() => c().setParagraph().run()} active={editor.isActive("paragraph")}><Pilcrow className="size-4" /></Btn>
      <Btn label="Heading" on={() => c().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })}><Heading2 className="size-4" /></Btn>
      <Btn label="Subheading" on={() => c().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })}><Heading3 className="size-4" /></Btn>
      <span className="mx-1 h-5 w-px bg-line" />
      <Btn label="Bold" on={() => c().toggleBold().run()} active={editor.isActive("bold")}><Bold className="size-4" /></Btn>
      <Btn label="Italic" on={() => c().toggleItalic().run()} active={editor.isActive("italic")}><Italic className="size-4" /></Btn>
      <Btn label="Link" on={link} active={editor.isActive("link")}><Link2 className="size-4" /></Btn>
      <span className="mx-1 h-5 w-px bg-line" />
      <Btn label="Bulleted list" on={() => c().toggleBulletList().run()} active={editor.isActive("bulletList")}><List className="size-4" /></Btn>
      <Btn label="Numbered list" on={() => c().toggleOrderedList().run()} active={editor.isActive("orderedList")}><ListOrdered className="size-4" /></Btn>
      <Btn label="Pull quote" on={() => c().toggleBlockquote().run()} active={editor.isActive("blockquote")}><Quote className="size-4" /></Btn>
      <Btn label="Divider" on={() => c().setHorizontalRule().run()}><Minus className="size-4" /></Btn>
      <Btn label="Insert image" on={() => file.current?.click()} disabled={busy}>{busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}</Btn>
      <span className="mx-1 h-5 w-px bg-line" />
      <Btn label="Undo" on={() => c().undo().run()} disabled={!editor.can().undo()}><Undo2 className="size-4" /></Btn>
      <Btn label="Redo" on={() => c().redo().run()} disabled={!editor.can().redo()}><Redo2 className="size-4" /></Btn>
      <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = ""; }} />
      {err && <span className="ml-2 text-xs text-red-600">{err}</span>}
    </div>
  );
}

/** Rich article editor. Posts the HTML in a hidden field named `name`. */
export function RichEditor({ name, initialHtml }: { name: string; initialHtml: string }) {
  const [html, setHtml] = useState(initialHtml);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, link: false, code: false, codeBlock: false, underline: false }),
      Link.configure({ openOnClick: false, autolink: true }),
      Image,
    ],
    content: initialHtml || "<p></p>",
    editorProps: { attributes: { class: "rich min-h-[420px] px-5 py-4 focus:outline-none", "aria-label": "Article" } },
    onUpdate: ({ editor }) => setHtml(editor.getHTML()),
  });

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white focus-within:border-brand-blue">
      {editor ? <Toolbar editor={editor} /> : <div className="h-11 border-b border-line" />}
      <EditorContent editor={editor} />
      <input type="hidden" name={name} value={html} />
    </div>
  );
}
