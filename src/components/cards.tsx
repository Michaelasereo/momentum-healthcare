import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { accentClasses, type Product, type Service } from "@/lib/site";
import { ProductLogo } from "./ProductSymbol";
import { ImagePlaceholder, Photo } from "./ui";
import type { PhotoRef } from "@/lib/photos";

export function ServiceCard({ service, icon }: { service: Service; icon?: string }) {
  const a = accentClasses[service.accent];
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-navy/5 md:p-8"
    >
      {icon ? (
        // Icon uploaded in CMS → Pages → (service)
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon} alt="" className="size-12 rounded-[10px] object-contain" />
      ) : (
        <span className={`grid size-10 place-items-center rounded-[10px] ${a.tint} ${a.text}`}>
          <Layers className="size-5" aria-hidden />
        </span>
      )}
      <h3 className="text-lg font-semibold leading-snug">{service.title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-muted">{service.short}</p>
      <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-brand-blue">
        Learn more <ArrowRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}

export function ProductItem({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-white p-5 transition hover:border-brand-blue/40 hover:shadow-lg hover:shadow-navy/5 md:p-6"
    >
      <span className="flex items-center justify-between gap-4">
        <ProductLogo glyph={product.glyph} badge={product.badge} label={product.logoLabel} title={`Momentum ${product.title} logo`} size="sm" />
        <ArrowRight className="size-5 shrink-0 transition group-hover:translate-x-0.5 group-hover:text-brand-blue" aria-hidden />
      </span>
      <span className="flex flex-col gap-1">
        <span className="font-semibold leading-snug">{product.title}</span>
        <span className="text-sm leading-relaxed text-muted">{product.short}</span>
      </span>
    </Link>
  );
}

export type ArticleCardData = {
  href: string;
  meta: string;
  title: string;
  image?: string | null;
  imageAlt?: string | null;
  photo?: PhotoRef;
};

export function ArticleCard({ item }: { item: ArticleCardData }) {
  return (
    <Link href={item.href} className="group flex flex-col gap-4">
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- CMS images come from Supabase storage
        <img
          src={item.image}
          alt={item.imageAlt ?? ""}
          className="aspect-[16/10] w-full rounded-[var(--radius-card)] object-cover"
          loading="lazy"
        />
      ) : item.photo ? (
        <Photo photo={item.photo} className="aspect-[16/10] w-full" sizes="(min-width: 768px) 384px, 100vw" />
      ) : (
        <ImagePlaceholder label="Article image" className="aspect-[16/10] w-full" />
      )}
      <p className="text-xs font-medium uppercase tracking-[0.1em] text-brand-blue">{item.meta}</p>
      <h3 className="text-lg font-semibold leading-snug group-hover:text-brand-blue">{item.title}</h3>
    </Link>
  );
}
