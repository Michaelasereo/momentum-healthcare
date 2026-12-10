import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Globe, Search } from "lucide-react";
import { Sidebar } from "@/components/admin/Sidebar";
import { getStaff } from "@/lib/supabase/server";

async function Shell({ children }: { children: React.ReactNode }) {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return (
    <div className="flex min-h-screen flex-col bg-surface lg:flex-row">
      <Sidebar name={staff.name} role={staff.role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-line bg-white px-5 py-3 md:px-8">
          <form action="/admin/search" role="search" className="relative w-full max-w-[420px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              name="q"
              placeholder="Search posts, projects, leads, media…"
              aria-label="Search the CMS"
              className="w-full rounded-full border border-line bg-surface py-2 pl-10 pr-4 text-sm placeholder:text-muted/80 focus:border-brand-blue focus:bg-white focus:outline-none"
            />
          </form>
          <Link href="/" target="_blank" className="hidden shrink-0 items-center gap-2 text-sm font-medium hover:text-brand-blue sm:inline-flex">
            <Globe className="size-4" aria-hidden /> View site
          </Link>
        </header>
        <main className="flex flex-1 flex-col gap-6 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-surface text-sm text-muted">Loading…</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
