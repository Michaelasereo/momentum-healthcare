import sanitizeHtml from "sanitize-html";
import type { Block } from "@/lib/content";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const headingId = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Old structured blocks → HTML, so earlier posts open in the rich editor. */
export function blocksToHtml(blocks?: Block[] | null): string {
  return (blocks ?? [])
    .map((b) =>
      b.type === "html" ? b.html
      : b.type === "h2" ? `<h2>${esc(b.text)}</h2>`
      : b.type === "quote" ? `<blockquote><p>${esc(b.text)}</p></blockquote>`
      : b.type === "list" ? `<ul>${b.items.map((i) => `<li><p>${esc(i)}</p></li>`).join("")}</ul>`
      : `<p>${esc(b.text)}</p>`,
    )
    .join("");
}

/** Clean editor HTML: keep only article formatting, give headings anchor ids. */
export function cleanArticleHtml(html: string): string {
  const clean = sanitizeHtml(html, {
    allowedTags: ["p", "h2", "h3", "strong", "em", "s", "a", "ul", "ol", "li", "blockquote", "img", "br", "hr"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: (tag, attribs) => {
        const external = /^https?:/.test(attribs.href ?? "");
        return { tagName: "a", attribs: { href: attribs.href ?? "#", ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}) } };
      },
    },
  });
  const seen = new Map<string, number>();
  return clean.replace(/<(h2|h3)>([\s\S]*?)<\/\1>/g, (_, tag: string, inner: string) => {
    let id = headingId(inner) || "section";
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n + 1}`;
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });
}

/** Table of contents entries from blocks (structured h2 or <h2 id> in HTML). */
export function tocFromBlocks(blocks: Block[]): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  for (const b of blocks) {
    if (b.type === "h2") out.push({ id: headingId(b.text), text: b.text });
    if (b.type === "html")
      for (const m of b.html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g))
        out.push({ id: m[1], text: m[2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&") });
  }
  return out;
}
