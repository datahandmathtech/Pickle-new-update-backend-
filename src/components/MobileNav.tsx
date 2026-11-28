"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS_INFO, SITE_COPY } from "@/content/siteCopy";
import { trackEvent } from "@/lib/analytics";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(true);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded border-2 border-[#FFF1D6]/40 bg-[#9B0910] text-[#FFF1D6] transition hover:border-[#F5B51B]"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
          data-lenis-prevent
          className="fixed inset-0 z-50 flex justify-end bg-[#351912]/70"
          onClick={() => setOpen(false)}
        >
          <div
            id="mobile-navigation-panel"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-sm overflow-y-auto overscroll-contain border-l-2 border-[#F5B51B] bg-[#9B0910] px-5 py-5 text-[#FFF1D6] shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#FFF1D6]/20 pb-3">
              <span className="text-xs font-extrabold tracking-widest text-[#F5B51B] uppercase">
                Navigation Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded border border-[#FFF1D6]/40 bg-[#B52218] text-[#FFF1D6] hover:border-[#F5B51B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {SITE_COPY.header.navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.children && pathname.startsWith("/products"));

                if (item.children) {
                  return (
                    <div key={item.href} className="border-b border-[#FFF1D6]/15 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={`flex min-h-11 flex-1 items-center py-2 text-base font-bold ${
                            isActive ? "text-[#F5B51B]" : "text-[#FFF1D6] hover:text-[#F5B51B]"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setProductsOpen((prev) => !prev)}
                          aria-expanded={productsOpen}
                          aria-label="Toggle Products Submenu"
                          className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded text-[#F5B51B] hover:bg-[#B52218]"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform ${
                              productsOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {productsOpen ? (
                        <div className="mt-1 flex flex-col gap-1 pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className={`flex min-h-11 items-center rounded px-3 py-2 text-sm font-semibold ${
                                pathname === child.href
                                  ? "bg-[#B52218] text-[#F5B51B]"
                                  : "text-[#FFF1D6]/90 hover:bg-[#B52218] hover:text-[#F5B51B]"
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center border-b border-[#FFF1D6]/15 py-2 text-base font-bold ${
                      isActive ? "text-[#F5B51B]" : "text-[#FFF1D6] hover:text-[#F5B51B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 space-y-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="retro-shadow flex min-h-12 w-full items-center justify-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-5 py-3 text-sm font-extrabold tracking-wide text-[#351912] uppercase"
              >
                <span>{SITE_COPY.header.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <div className="rounded border border-[#FFF1D6]/20 bg-[#B52218] p-4 text-xs">
                <p className="font-bold tracking-wider text-[#F5B51B] uppercase">
                  Sales Desk · Udaipur
                </p>
                <div className="mt-2 flex flex-col gap-2">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      onClick={() =>
                        trackEvent("click_call", { phone_location: "mobile_menu" })
                      }
                      className="inline-flex min-h-10 items-center gap-2 font-semibold text-[#FFF1D6]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F5B51B]" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
