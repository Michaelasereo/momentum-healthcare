import Link from "next/link";

export const input =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm placeholder:text-muted/70 focus:border-brand-blue focus:outline-none";

export function PageHeader({ title, intro, children, crumbs }: { title: string; intro?: string; children?: React.ReactNode; crumbs?: { label: string; href?: string }[] }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-1.5">
        {crumbs && (
          <p className="text-sm text-muted">
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {i > 0 && " / "}
                {c.href ? <Link href={c.href} className="hover:text-brand-blue">{c.label}</Link> : c.label}
              </span>
            ))}
          </p>
        )}
        <h1 className="text-[28px] font-semibold tracking-tight md:text-[34px]">{title}</h1>
        {intro && <p className="text-sm text-muted">{intro}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

const cardColors = { blue: "bg-[#034CAF]", green: "bg-[#059669]", amber: "bg-[#D08508]", red: "bg-[#CC2626]" };

export function StatCard({ label, value, note, color }: { label: string; value: string | number; note?: string; color: keyof typeof cardColors }) {
  return (
    <div className={`flex flex-col gap-2 rounded-xl px-[18px] py-4 text-white ${cardColors[color]}`}>
      <p className="text-sm font-medium text-white/90">{label}</p>
      <p className="text-[34px] font-semibold leading-none">{value}</p>
      {note && <p className="text-xs text-white/80">{note}</p>}
    </div>
  );
}

const pill: Record<string, string> = {
  published: "bg-tint-green text-[#047a3c]",
  draft: "bg-tint-yellow text-[#8a6200]",
  scheduled: "bg-tint-blue text-brand-blue",
  archived: "bg-surface text-muted",
  new: "bg-tint-blue text-brand-blue",
  contacted: "bg-tint-yellow text-[#8a6200]",
  qualified: "bg-tint-green text-[#047a3c]",
  won: "bg-tint-green text-[#047a3c]",
  lost: "bg-tint-red text-brand-red",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${pill[status] ?? "bg-surface text-muted"}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  );
}

export function Card({ title, action, children, className = "" }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-line bg-white ${className}`}>
      {title && (
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-semibold">{title}</h2>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
      {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function PrimaryButton({ children, name, value }: { children: React.ReactNode; name?: string; value?: string }) {
  return (
    <button name={name} value={value} className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">
      {children}
    </button>
  );
}

export function LinkButton({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return (
    <Link
      href={href}
      className={
        primary
          ? "rounded-full bg-brand-blue px-5 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]"
          : "rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue"
      }
    >
      {children}
    </Link>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-xl bg-surface p-8 text-center text-sm text-muted">{children}</p>;
}

export function Tabs({ base, current, tabs }: { base: string; current: string; tabs: { key: string; label: string; count?: number }[] }) {
  return (
    <nav className="flex gap-6 border-b border-line text-sm">
      {tabs.map((t) => (
        <Link
          key={t.key}
          href={t.key === "all" ? base : `${base}?tab=${t.key}`}
          className={`-mb-px border-b-2 pb-3 font-medium ${current === t.key ? "border-brand-blue text-ink" : "border-transparent text-muted hover:text-ink"}`}
        >
          {t.label}
          {t.count !== undefined && <span className="ml-1.5 text-xs text-muted">{t.count}</span>}
        </Link>
      ))}
    </nav>
  );
}

const zohoStyles: Record<string, [string, string]> = {
  synced: ["In Zoho", "bg-tint-green text-[#047a3c]"],
  failed: ["Zoho sync failed", "bg-tint-red text-[#b42318]"],
  not_configured: ["Zoho not connected", "bg-surface text-muted"],
};

export function ZohoPill({ status }: { status?: string | null }) {
  const [label, cls] = zohoStyles[status ?? "not_configured"] ?? zohoStyles.not_configured;
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${cls}`}>{label}</span>;
}
