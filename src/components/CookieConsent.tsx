"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "mh-cookie-consent";
type Choice = "all" | "essential";

function read(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

function loadSalesIq(code: string) {
  if (document.getElementById("zsiqscript")) return;
  const w = window as unknown as { $zoho?: { salesiq?: unknown } };
  w.$zoho = w.$zoho || {};
  w.$zoho.salesiq = w.$zoho.salesiq || { ready() {} };
  const s = document.createElement("script");
  s.id = "zsiqscript";
  s.defer = true;
  s.src = `https://salesiq.zohopublic.com/widget?wc=${encodeURIComponent(code)}`;
  document.body.appendChild(s);
}

/** Cookie banner. Optional cookies (the Zoho chat widget) load only after "Accept all". */
export function CookieConsent({ salesIq }: { salesIq?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const c = read();
    if (!c) setOpen(true);
    else if (c === "all" && salesIq) loadSalesIq(salesIq);
    const reopen = () => setOpen(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, [salesIq]);

  const choose = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* storage unavailable: still close for this visit */
    }
    setOpen(false);
    if (c === "all" && salesIq) loadSalesIq(salesIq);
    if (c === "essential" && document.getElementById("zsiqscript")) window.location.reload();
  };

  if (!open) return null;
  return (
    <div role="dialog" aria-live="polite" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-[420px]">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_40px_rgba(11,27,51,0.16)]">
        <div className="flex flex-col gap-1.5">
          <p className="font-semibold">We use cookies</p>
          <p className="text-sm leading-relaxed text-muted">
            Essential cookies keep this site working. With your permission we also use cookies for our live chat. Read our{" "}
            <Link href="/cookie-policy" className="text-brand-blue underline underline-offset-2">Cookie Policy</Link>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => choose("all")} className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Accept all</button>
          <button onClick={() => choose("essential")} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-brand-blue">Essential only</button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>
      Cookie settings
    </button>
  );
}
