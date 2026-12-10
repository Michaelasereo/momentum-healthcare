/** Temporary block on pages whose full sections are still being built from the hi-fi designs. */
export function ComingNext({ section }: { section: string }) {
  if (process.env.NEXT_PUBLIC_SHOW_BUILD_NOTES !== "true") return null;
  return (
    <section className="section">
      <div className="container-site rounded-2xl border border-dashed border-line p-8 text-sm text-muted">
        The remaining {section} sections are being built from the hi-fi designs.
      </div>
    </section>
  );
}
