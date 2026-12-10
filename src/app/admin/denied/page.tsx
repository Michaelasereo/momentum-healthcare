import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function DeniedPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-surface p-6">
      <div className="flex max-w-sm flex-col items-center gap-4 text-center">
        <ShieldAlert className="size-10 text-brand-red" aria-hidden />
        <h1 className="text-2xl font-semibold">You don&apos;t have access to this page</h1>
        <p className="text-sm text-muted">Your role doesn&apos;t include this area. Ask an admin if you need access.</p>
        <Link href="/admin" className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-medium text-white">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
