import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-site flex max-w-[640px] flex-col items-center gap-5 text-center">
        <p className="text-[64px] font-semibold text-brand-blue md:text-[96px]">404</p>
        <h1 className="text-[28px] font-semibold md:text-[40px]">We could not find that page</h1>
        <p className="text-muted">The page may have moved, or the link may be wrong. Try one of the links below.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/">Go to home</Button>
          <Button href="/contact" variant="secondary">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
