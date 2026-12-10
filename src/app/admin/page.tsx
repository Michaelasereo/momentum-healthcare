import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getStaff } from "@/lib/supabase/server";

async function Dashboard() {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return (
    <div className="p-10">
      <h1 className="text-2xl font-semibold">Welcome, {staff.name}</h1>
      <p className="mt-2 text-muted">Role: {staff.role}. The CMS screens are next in the build.</p>
    </div>
  );
}

export default function AdminHome() {
  return (
    <Suspense fallback={<div className="p-10 text-muted">Loading…</div>}>
      <Dashboard />
    </Suspense>
  );
}
