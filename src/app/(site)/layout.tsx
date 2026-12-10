import Script from "next/script";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/momentum-wordmark.png`,
  email: site.email,
  sameAs: [
    "https://www.facebook.com/Momentumhealthcares",
    "https://x.com/momentumHCare",
    "https://www.linkedin.com/company/momentum-healthcare-group/",
    "https://www.tiktok.com/@momentumhealthcare",
    "https://www.instagram.com/momentum_healthcare",
  ],
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const salesIq = process.env.NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      {/* Chat box: Zoho SalesIQ (part of Zoho Marketing Plus). Set the widget code to enable. */}
      {salesIq && (
        <Script id="zsiq" strategy="lazyOnload">
          {`window.$zoho=window.$zoho||{};$zoho.salesiq=$zoho.salesiq||{ready:function(){}};
            var s=document.createElement("script");s.id="zsiqscript";s.defer=true;
            s.src="https://salesiq.zohopublic.com/widget?wc=${salesIq}";document.body.appendChild(s);`}
        </Script>
      )}
    </>
  );
}
