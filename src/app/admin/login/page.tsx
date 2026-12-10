import Image from "next/image";
import { LoginForm } from "./LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between bg-brand-blue p-12 text-white lg:flex">
        <div className="flex gap-2" aria-hidden>
          {["bg-brand-red", "bg-brand-blue", "bg-brand-yellow", "bg-brand-green"].map((c) => (
            <span key={c} className={`size-4 rounded-full border-2 border-white ${c}`} />
          ))}
        </div>
        <div className="flex max-w-md flex-col gap-4">
          <h1 className="text-[40px] font-semibold leading-tight">Momentum website CMS</h1>
          <p className="text-white/85">Manage pages, blog posts, projects, reports, careers and leads in one place.</p>
        </div>
        <p className="text-sm text-white/70">Staff access only</p>
      </aside>
      <main className="flex items-center justify-center bg-white p-6">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Image src="/momentum-wordmark.png" alt="Momentum Healthcare" width={418} height={76} className="h-8 w-auto self-start" />
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">Sign in</h2>
            <p className="text-sm text-muted">Use the email your administrator invited.</p>
          </div>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
