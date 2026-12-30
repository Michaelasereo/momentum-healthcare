"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

type QA = { q: string; a: string };

/** Edit a page's FAQ: add, remove, reorder. Posts JSON in `faq_json`. */
export function FaqEditor({ initial, defaults }: { initial: QA[]; defaults: QA[] }) {
  const [items, setItems] = useState<QA[]>(initial.length ? initial : defaults);
  const set = (i: number, k: keyof QA, v: string) => setItems((xs) => xs.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const move = (i: number, d: number) =>
    setItems((xs) => {
      const n = [...xs];
      const t = i + d;
      if (t < 0 || t >= n.length) return xs;
      [n[i], n[t]] = [n[t], n[i]];
      return n;
    });
  const field = "w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none";
  const btn = "grid size-8 place-items-center rounded-lg text-ink/70 hover:bg-surface disabled:opacity-30";

  return (
    <div className="flex flex-col gap-4">
      {items.map((x, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-xl border border-line p-3">
          <div className="flex items-center gap-1">
            <span className="flex-1 text-xs font-medium text-muted">Question {i + 1}</span>
            <button type="button" className={btn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move question ${i + 1} up`}><ArrowUp className="size-4" /></button>
            <button type="button" className={btn} onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move question ${i + 1} down`}><ArrowDown className="size-4" /></button>
            <button type="button" className={`${btn} hover:text-[#b42318]`} onClick={() => setItems((xs) => xs.filter((_, j) => j !== i))} aria-label={`Delete question ${i + 1}`}><Trash2 className="size-4" /></button>
          </div>
          <input value={x.q} onChange={(e) => set(i, "q", e.target.value)} placeholder="Question" aria-label={`Question ${i + 1}`} className={`${field} font-medium`} />
          <textarea value={x.a} onChange={(e) => set(i, "a", e.target.value)} placeholder="Answer" rows={3} aria-label={`Answer ${i + 1}`} className={field} />
        </div>
      ))}
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setItems((xs) => [...xs, { q: "", a: "" }])} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-brand-blue">
          <Plus className="size-4" /> Add question
        </button>
        <button type="button" onClick={() => setItems(defaults)} className="rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-ink">
          Reset to designed questions
        </button>
      </div>
      <input type="hidden" name="faq_json" value={JSON.stringify(items.filter((x) => x.q.trim() && x.a.trim()))} />
    </div>
  );
}
