"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, GripVertical } from "lucide-react";

/** Reorder and show/hide home page sections. Posts JSON in `home_order` and `home_hidden`. */
export function SectionOrder({ labels, initialOrder, initialHidden }: { labels: Record<string, string>; initialOrder: string[]; initialHidden: string[] }) {
  const [order, setOrder] = useState(initialOrder);
  const [hidden, setHidden] = useState<string[]>(initialHidden);
  const [dragging, setDragging] = useState<string | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;
    const next = [...order];
    const [k] = next.splice(from, 1);
    next.splice(to, 0, k);
    setOrder(next);
  };
  const toggle = (k: string) => setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : [...h, k]));
  const btn = "grid size-8 place-items-center rounded-lg text-ink/70 hover:bg-surface disabled:opacity-30";

  return (
    <div className="flex flex-col gap-2">
      <Fixed label="Hero" />
      <ol className="flex flex-col gap-2">
        {order.map((k, i) => {
          const off = hidden.includes(k);
          return (
            <li
              key={k}
              draggable
              onDragStart={() => setDragging(k)}
              onDragEnd={() => setDragging(null)}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragging && dragging !== k) move(order.indexOf(dragging), i);
              }}
              className={`flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 transition ${dragging === k ? "border-brand-blue shadow-md" : "border-line"} ${off ? "opacity-60" : ""}`}
            >
              <GripVertical className="size-4 shrink-0 cursor-grab text-muted" aria-hidden />
              <span className="w-6 text-sm text-muted">{i + 1}</span>
              <span className={`flex-1 text-sm font-medium ${off ? "line-through" : ""}`}>{labels[k]}</span>
              <button type="button" onClick={() => toggle(k)} className={btn} aria-label={off ? `Show ${labels[k]}` : `Hide ${labels[k]}`} title={off ? "Show on home page" : "Hide from home page"}>
                {off ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
              <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} className={btn} aria-label={`Move ${labels[k]} up`}>
                <ArrowUp className="size-4" />
              </button>
              <button type="button" onClick={() => move(i, i + 1)} disabled={i === order.length - 1} className={btn} aria-label={`Move ${labels[k]} down`}>
                <ArrowDown className="size-4" />
              </button>
            </li>
          );
        })}
      </ol>
      <Fixed label="Closing call to action" />
      <input type="hidden" name="home_order" value={JSON.stringify(order)} />
      <input type="hidden" name="home_hidden" value={JSON.stringify(hidden)} />
    </div>
  );
}

function Fixed({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-dashed border-line px-3 py-2.5 text-sm text-muted">
      <span className="size-4" />
      <span className="flex-1">{label}</span>
      <span className="text-xs">Always shown here</span>
    </div>
  );
}
