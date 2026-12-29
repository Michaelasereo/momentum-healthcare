"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { browserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const { error } = await browserClient().auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setPending(false);
    if (error) {
      const msg = error.message.toLowerCase();
      return setError(
        msg.includes("invalid login") ? "That email and password don't match."
        : msg.includes("not confirmed") ? "This email hasn't been confirmed yet. Confirm the user in Supabase, then try again."
        : `Couldn't sign in: ${error.message}`,
      );
    }
    router.replace("/admin");
    router.refresh();
  }

  const field = "w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-brand-blue focus:outline-none";
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Password
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>
      <a href="/admin/login/forgot" className="-mt-2 self-end text-sm font-medium text-brand-blue">Forgot password?</a>
      {error && <p role="alert" className="text-sm text-brand-red">{error}</p>}
      <button disabled={pending} className="rounded-full bg-brand-blue py-3 font-medium text-white disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
