import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button, Eyebrow } from "./ui";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        <li>
          <Link href="/" className="hover:text-brand-blue">
            Home
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1">
            <ChevronRight className="size-3.5" aria-hidden />
            {c.href ? (
              <Link href={c.href} className="hover:text-brand-blue">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageIntro({
  eyebrow,
  title,
  intro,
  crumbs,
  primary,
  secondary,
  icon,
  children,
}: {
  icon?: React.ReactNode;
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs: Crumb[];
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="section bg-surface pt-8 md:pt-12">
      <div className="container-site flex flex-col gap-8">
        <Breadcrumbs items={crumbs} />
        <div className="flex max-w-[820px] flex-col gap-5">
          {icon}
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[56px]">{title}</h1>
          {intro && <p className="text-base leading-relaxed text-muted md:text-lg">{intro}</p>}
          {(primary || secondary) && (
            <div className="flex flex-col gap-3 sm:flex-row">
              {primary && <Button href={primary.href}>{primary.label}</Button>}
              {secondary && (
                <Button href={secondary.href} variant="secondary">
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
