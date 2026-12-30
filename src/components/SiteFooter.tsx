import { CookieSettingsButton } from "@/components/CookieConsent";
import Image from "next/image";
import Link from "next/link";
import { getMediaFolder } from "@/lib/content";
import { footerNav, legalNav, site } from "@/lib/site";
import { getSettings } from "@/lib/settings";
import { NewsletterForm } from "./NewsletterForm";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/Momentumhealthcares", path: "M14 9h3V5h-3c-2.8 0-4 1.7-4 4.3V11H7v4h3v9h4v-9h3l1-4h-4V9.5c0-.4.3-.5.6-.5Z" },
  { label: "X", href: "https://x.com/momentumHCare", path: "M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.3L5.3 21H2.2l7.3-8.4L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/momentum-healthcare-group/", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" },
  { label: "TikTok", href: "https://www.tiktok.com/@momentumhealthcare", path: "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-1.8-2.5V9.6a5.8 5.8 0 1 0 5 5.8V9a7.4 7.4 0 0 0 4.3 1.4V7.2a4.3 4.3 0 0 1-3.2-1.4Z" },
  { label: "Instagram", href: "https://www.instagram.com/momentum_healthcare", path: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.8a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 2c-2.7 0-3.1 0-4.1.1C4.3 2.3 2.3 4.3 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 3.6 2.2 5.6 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-3.6-2.2-5.6-5.8-5.8C15.1 2 14.7 2 12 2Z" },
];

export async function SiteFooter() {
  const [[badge], settings] = await Promise.all([getMediaFolder("badges"), getSettings()]);
  const hrefs: Record<string, string> = { Facebook: settings.socials.facebook, X: settings.socials.x, LinkedIn: settings.socials.linkedin, TikTok: settings.socials.tiktok, Instagram: settings.socials.instagram };
  return (
    <footer className="bg-navy px-5 pb-8 pt-12 text-white md:px-10 md:pt-20">
      <div className="container-site">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="flex max-w-[340px] flex-col gap-5">
            <Link href="/" className="w-fit rounded-xl bg-white px-4 py-3" aria-label="Momentum Healthcare home">
              <Image src="/momentum-wordmark.png" alt="Momentum Healthcare" width={418} height={76} className="h-7 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              A healthcare services and technology organisation supporting the growth of the healthcare industry.
            </p>
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold">Insights and product updates</p>
              <NewsletterForm />
            </div>
            {/* NDPR audit badge, uploaded to the "Badges" folder of the CMS media library */}
            {badge && (
              <a
                href={badge.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View the NDPR audit certificate badge full size"
                className="w-fit overflow-hidden rounded-xl bg-white p-2 transition hover:ring-2 hover:ring-white/40"
              >
                {/* Large enough to read and to scan its QR code. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={badge.url} alt={badge.alt || "NDPR Audit Compliant 2025"} width={200} height={200} loading="lazy" className="block h-auto w-[180px] md:w-[200px]" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 lg:gap-x-14">
            {Object.entries(footerNav).map(([heading, links]) => (
              <div key={heading} className="flex flex-col gap-3">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/60">{heading}</p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-white/90 hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="order-last text-sm text-white/70 lg:order-first">
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {legalNav.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-white/80 hover:text-white">
                {l.label}
              </Link>
            ))}
            <CookieSettingsButton className="text-sm text-white/80 hover:text-white" />
            <ul className="flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={hrefs[s.label] || s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-8 place-items-center rounded-full border border-white/30 hover:bg-white/10"
                  >
                    <svg viewBox="0 0 24 24" className="size-4 fill-white" aria-hidden>
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
