import Image from "next/image";
import Link from "next/link";
import { pexels, type PhotoRef } from "@/lib/photos";
import { ArrowRight, ImageIcon } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "link";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";
  const styles = {
    primary: "bg-brand-blue px-5 py-3 text-white hover:bg-[#023d8c]",
    secondary: "border border-line bg-white px-5 py-3 text-ink hover:border-brand-blue",
    inverse: "border border-white/40 px-5 py-3 text-white hover:bg-white/10",
    link: "w-fit text-ink hover:text-brand-blue",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      {variant === "link" && <ArrowRight className="size-4" aria-hidden />}
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-xs font-medium uppercase tracking-[0.12em] ${light ? "text-white/80" : "text-brand-blue"}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`flex max-w-[720px] flex-col gap-4 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag
        className={`text-[28px] font-semibold leading-tight tracking-tight md:text-[40px] ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`text-base leading-relaxed md:text-lg ${light ? "text-white/85" : "text-muted"}`}>{intro}</p>
      )}
    </div>
  );
}

/** Grey placeholder used wherever the client still has to supply an image. */
export function ImagePlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] bg-placeholder text-center text-sm text-muted ${className}`}
      role="img"
      aria-label={label}
    >
      <ImageIcon className="size-5 opacity-60" aria-hidden />
      <span className="px-4">{label}</span>
    </div>
  );
}

/** Photograph with rounded corners; uses placeholder stock until the CMS provides one. */
export function Photo({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 1200px, 100vw",
  priority = false,
}: {
  photo: PhotoRef;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-card)] bg-placeholder ${className}`}>
      <Image src={pexels(photo.id)} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
