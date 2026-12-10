import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { mainNav } from "@/lib/site";
import { Button } from "./ui";
import { MobileNav } from "./MobileNav";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/momentum-wordmark.png"
      alt="Momentum Healthcare"
      width={418}
      height={76}
      priority
      className={`h-[30px] w-auto md:h-9 ${className}`}
    />
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-site flex items-center justify-between px-5 py-4 md:px-0 md:py-5">
        <Link href="/" aria-label="Momentum Healthcare home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-[15px] font-medium text-ink hover:text-brand-blue"
                >
                  {item.label}
                  <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden />
                </Link>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-72 rounded-2xl border border-line bg-white p-2 shadow-xl shadow-navy/10">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block rounded-xl px-4 py-2.5 text-sm text-ink hover:bg-surface hover:text-brand-blue"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-[15px] font-medium text-ink hover:text-brand-blue"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact">Get in touch</Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
