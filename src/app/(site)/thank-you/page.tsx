import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default function ThankYouPage() {
  return (
    <section className="section">
      <div className="container-site flex max-w-[640px] flex-col items-center gap-5 text-center">
        <CheckCircle2 className="size-12 text-brand-green" aria-hidden />
        <h1 className="text-[32px] font-semibold leading-tight md:text-[44px]">Thank you. We have received your request.</h1>
        <p className="text-muted">A member of our team will reply within one working day.</p>
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}
