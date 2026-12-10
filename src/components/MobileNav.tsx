"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("Services");
  const pathname = usePathname();

  // Close the menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-[10px] bg-surface"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {/* Portalled to <body>: the header's backdrop-blur would otherwise trap this fixed panel inside the header. */}
      {open && createPortal(
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[69px] z-[60] flex flex-col overflow-y-auto bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="flex-1 px-5 pt-2">
            {mainNav.map((item) => {
              const isOpen = expanded === item.label;
              return (
                <div key={item.label} className="border-b border-placeholder py-4">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between text-lg font-semibold"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                      >
                        {item.label}
                        <ChevronDown className={`size-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && (
                        <ul className="mt-3 flex flex-col gap-3">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="text-[15px] text-ink/75">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} className="block text-lg font-semibold">
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="flex flex-col gap-3 px-5 pb-7 pt-6">
            <Link
              href="/request-a-demo"
              className="rounded-full bg-brand-blue py-3.5 text-center font-semibold text-white"
            >
              Request a demo
            </Link>
            <Link
              href="/contact"
              className="rounded-full border-[1.5px] border-brand-blue py-3.5 text-center font-semibold text-brand-blue"
            >
              Get in touch
            </Link>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
