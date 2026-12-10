"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

export type FilterItem = { key: string; category: string; text: string; node: React.ReactNode };

/** Category tabs + search over a server-rendered list. */
export function FilterGrid({
  items,
  tabs,
  placeholder,
  className = "grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3",
  pageSize = 9,
}: {
  items: FilterItem[];
  tabs: string[];
  placeholder: string;
  className?: string;
  pageSize?: number;
}) {
  const [tab, setTab] = useState(tabs[0]);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(pageSize);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (tab === tabs[0] || i.category.toLowerCase().includes(tab.toLowerCase())) &&
          i.text.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [items, tab, q, tabs],
  );

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => {
                setTab(t);
                setShown(pageSize);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                tab === t ? "bg-brand-blue text-white" : "border border-line bg-white hover:border-brand-blue"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="relative w-full lg:w-72">
          <span className="sr-only">{placeholder}</span>
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-blue focus:outline-none"
          />
        </label>
      </div>

      {filtered.length ? (
        <div className={className}>{filtered.slice(0, shown).map((i) => <div key={i.key}>{i.node}</div>)}</div>
      ) : (
        <p className="rounded-2xl bg-surface p-8 text-center text-muted">Nothing matches that search yet.</p>
      )}

      {filtered.length > shown && (
        <button
          onClick={() => setShown((s) => s + pageSize)}
          className="mx-auto rounded-full border border-line px-6 py-3 text-sm font-medium hover:border-brand-blue"
        >
          Load more
        </button>
      )}
    </div>
  );
}
