"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

/** Edit a simple list of short text items. Posts JSON in the hidden field `name`. */
export function ListEditor({ name, initial, defaults, itemLabel = "Item" }: { name: string; initial: string[]; defaults: string[]; itemLabel?: string }) {
  const [items, setItems] = useState<string[]>(initial.length ? initial : defaults);
  const move = (i: number, d: number) =>
    setItems((xs) => {
      const t = i + d;
      if (t < 0 || t >= xs.length) return xs;
      const n = [...xs];
      [n[i], n[t]] = [n[t], n[i]];
      return n;
    });
  const btn = "grid size-8 shrink-0 place-items-center rounded-lg text-ink/70 hover:bg-surface disabled:opacity-30";
  return (
    <div className="flex flex-col gap-2">
      {items.map((x, i) => (
        <div key={i} className="flex items-center gap-1">
          <input
            value={x}
            onChange={(e) => setItems((xs) => xs.map((v, j) => (j === i ? e.target.value : v)))}
            aria-label={`${itemLabel} ${i + 1}`}
            placeholder={itemLabel}
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          <button type="button" className={btn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${itemLabel.toLowerCase()} ${i + 1} up`}><ArrowUp className="size-4" /></button>
          <button type="button" className={btn} onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${itemLabel.toLowerCase()} ${i + 1} down`}><ArrowDown className="size-4" /></button>
          <button type="button" className={`${btn} hover:text-[#b42318]`} onClick={() => setItems((xs) => xs.filter((_, j) => j !== i))} aria-label={`Delete ${itemLabel.toLowerCase()} ${i + 1}`}><Trash2 className="size-4" /></button>
        </div>
      ))}
      <div className="mt-1 flex flex-wrap gap-3">
        <button type="button" onClick={() => setItems((xs) => [...xs, ""])} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-brand-blue">
          <Plus className="size-4" /> Add {itemLabel.toLowerCase()}
        </button>
        <button type="button" onClick={() => setItems(defaults)} className="rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-ink">
          Reset to designed list
        </button>
      </div>
      <input type="hidden" name={name} value={JSON.stringify(items.map((x) => x.trim()).filter(Boolean))} />
    </div>
  );
}
