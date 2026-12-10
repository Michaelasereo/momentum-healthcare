"use client";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex max-w-lg flex-col gap-4 rounded-2xl border border-line bg-white p-8">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-muted">{error.message || "The change couldn't be saved."}</p>
      <button onClick={reset} className="w-fit rounded-full bg-brand-blue px-5 py-2.5 text-sm font-medium text-white">Try again</button>
    </div>
  );
}
