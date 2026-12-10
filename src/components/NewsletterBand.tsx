import { NewsletterForm } from "./NewsletterForm";

export function NewsletterBand() {
  return (
    <section className="section">
      <div className="container-site">
        <div className="flex flex-col gap-6 rounded-3xl bg-navy px-6 py-10 text-white md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
          <div className="flex max-w-lg flex-col gap-2">
            <h2 className="text-2xl font-semibold md:text-3xl">Get insights in your inbox</h2>
            <p className="text-white/80">Monthly updates on healthcare, our products, events and reports. No spam.</p>
          </div>
          <div className="w-full md:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
