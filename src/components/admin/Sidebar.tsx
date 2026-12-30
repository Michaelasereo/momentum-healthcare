"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { House, Briefcase, FileText, Settings, FileBarChart, UsersRound, FolderKanban, Image as ImageIcon, Inbox, LayoutDashboard, LogOut, Menu, Newspaper, Users, X } from "lucide-react";
import type { Role } from "@/lib/supabase/server";
import { browserClient } from "@/lib/supabase/client";

const groups: { label?: string; roles: Role[]; items: { href: string; label: string; icon: typeof LayoutDashboard }[] }[] = [
  { roles: ["admin", "operations", "sales"], items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }] },
  {
    label: "Content",
    roles: ["admin", "operations"],
    items: [
      { href: "/admin/home", label: "Home page", icon: House },
      { href: "/admin/pages", label: "Pages", icon: FileText },
      { href: "/admin/blog", label: "Blog", icon: Newspaper },
      { href: "/admin/projects", label: "Projects", icon: FolderKanban },
      { href: "/admin/reports", label: "Reports", icon: FileBarChart },
      { href: "/admin/careers", label: "Careers", icon: Briefcase },
      { href: "/admin/team", label: "Team", icon: UsersRound },
    ],
  },
  { label: "Media", roles: ["admin", "operations"], items: [{ href: "/admin/media", label: "Media library", icon: ImageIcon }] },
  { label: "Engagement", roles: ["admin", "sales"], items: [{ href: "/admin/leads", label: "Leads", icon: Inbox }] },
  { label: "Admin", roles: ["admin"], items: [
      { href: "/admin/users", label: "Users and roles", icon: Users },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ] },
];

export function Sidebar({ name, role }: { name: string; role: Role }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const initials = name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  async function signOut() {
    await browserClient().auth.signOut();
    window.location.href = "/admin/login";
  }

  const nav = (
    <nav className="flex flex-1 flex-col gap-5 overflow-y-auto">
      {groups
        .filter((g) => g.roles.includes(role))
        .map((g, i) => (
          <div key={i} className="flex flex-col gap-1">
            {g.label && <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{g.label}</p>}
            {g.items.map(({ href, label, icon: Icon }) => {
              const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-tint-blue text-brand-blue" : "text-ink hover:bg-surface"}`}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              );
            })}
          </div>
        ))}
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden">
        <Image src="/momentum-wordmark.png" alt="Momentum" width={418} height={76} className="h-6 w-auto" />
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid size-9 place-items-center rounded-lg bg-surface">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <aside
        className={`${open ? "flex" : "hidden"} fixed inset-0 top-[57px] z-40 flex-col gap-6 bg-white p-4 lg:static lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-line`}
      >
        <div className="hidden items-center gap-2 px-2 pt-2 lg:flex">
          <Image src="/momentum-wordmark.png" alt="Momentum" width={418} height={76} className="h-6 w-auto" />
          <span className="rounded-full bg-tint-blue px-2 py-0.5 text-[11px] font-medium text-brand-blue">CMS</span>
        </div>
        {nav}
        <div className="flex items-center gap-3 rounded-xl border border-line p-3">
          <span className="grid size-9 place-items-center rounded-full bg-tint-blue text-xs font-semibold text-brand-blue">{initials}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="text-xs capitalize text-muted">{role}</p>
          </div>
          <button onClick={signOut} aria-label="Sign out" className="text-muted hover:text-brand-red">
            <LogOut className="size-4" />
          </button>
        </div>
      </aside>
    </>
  );
}
