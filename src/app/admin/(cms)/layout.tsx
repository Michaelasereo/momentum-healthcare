import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Globe } from "lucide-react";
import { Sidebar } from "@/components/admin/Sidebar";
import { getStaff } from "@/lib/supabase/server";

async function Shell({ children }: { children: React.ReactNode }) {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return (
    <div className="flex min-h-screen flex-col bg-surface lg:flex-row">
      <Sidebar name={staff.name} role={staff.role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="hidden items-center justify-end gap-4 border-b border-line bg-white px-8 py-3 lg:flex">
          <Link href="/" target="_blank" className="inline-flex items-center gap-2 text-sm font-medium hover:text-brand-blue">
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
