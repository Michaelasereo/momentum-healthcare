"use client";

import { useActionState, useId } from "react";
import { subscribeToNewsletter, type FormState } from "@/app/actions";

export function NewsletterForm() {
  const id = useId();
  const [state, action, pending] = useActionState<FormState, FormData>(subscribeToNewsletter, null);

  if (state?.ok) {
    return <p className="text-sm text-white/85">Thanks — you&apos;re subscribed.</p>;
  }

  return (
    <form action={action} className="flex gap-2">
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        id={id}
        name="email"
        type="email"
        required
        placeholder="Email address"
        className="min-w-0 flex-1 rounded-full border border-white/30 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-white px-5 py-3 text-sm font-medium text-ink disabled:opacity-60"
      >
        {pending ? "…" : "Subscribe"}
      </button>
      {state?.error && <p className="sr-only" role="alert">{state.error}</p>}
    </form>
  );
}
