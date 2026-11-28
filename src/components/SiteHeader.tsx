"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS_INFO, SITE_COPY } from "@/content/siteCopy";
import { trackEvent } from "@/lib/analytics";
import { MobileNav } from "@/components/MobileNav";

export function SiteHeader() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdown automatically on route navigation, outside click, or Escape
  useEffect(() => {
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleOutside = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };

    document.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [dropdownOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Mustard Utility Bar */}
      <div className="border-b border-[#351912]/20 bg-[#F5B51B] px-4 py-1.5 text-[#351912]">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-2 text-[10px] font-extrabold tracking-[0.16em] uppercase sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-3">
            <span>✳ {SITE_COPY.utilityBar[0]} ✳</span>
            <span className="hidden text-[#B52218] sm:inline">✦</span>
            <span className="hidden sm:inline">{SITE_COPY.utilityBar[1]}</span>
            <span className="hidden text-[#B52218] md:inline">✦</span>
            <span className="hidden md:inline">{SITE_COPY.utilityBar[2]}</span>
          </div>

          <a
            href={BUSINESS_INFO.phones[0].href}
            onClick={() => trackEvent("click_call", { phone_location: "utility_bar" })}
            className="inline-flex min-h-7 items-center gap-1.5 font-extrabold text-[#351912] hover:text-[#9B0910]"
          >
            <Phone className="h-3 w-3" />
            <span>Sales: {BUSINESS_INFO.phones[0].display}</span>
          </a>
        </div>
      </div>

      {/* Fiery Red Main Navigation Header */}
      <div className="border-b border-[#FFF1D6]/20 bg-[#B52218] shadow-md">
        <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Approved Logo Asset */}
          <Link href="/" className="shrink-0" aria-label="Indra's Delicacy Home">
            <img
              src="/brand/indras-delicacy-logo.svg"
              alt="Indra’s Delicacy — Traditional Pickles, Papad & Spices"
              width={215}
              height={65}
              className="h-12 w-auto sm:h-14"
            />
          </Link>

          {/* Desktop & Tablet Landscape Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {SITE_COPY.header.navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.children && pathname.startsWith("/products"));

              if (item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setDropdownOpen(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setDropdownOpen(false);
                      }
                    }}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={`inline-flex min-h-11 items-center py-2 pr-1 text-[13px] font-bold tracking-wide whitespace-nowrap transition-colors xl:text-sm ${
                          active
                            ? "text-[#F5B51B]"
                            : "text-[#FFF1D6] hover:text-[#F5B51B]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        aria-expanded={dropdownOpen}
                        aria-label="Toggle Products Submenu"
                        className="inline-flex min-h-11 min-w-10 cursor-pointer items-center justify-center text-[#FFF1D6] hover:text-[#F5B51B]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {dropdownOpen ? (
                      /* Seamless pt-2 wrapper eliminates the 4px hover dead-zone */
                      <div className="absolute top-full left-0 z-50 w-72 pt-2">
                        <div className="retro-shadow border-2 border-[#351912] bg-[#FFF1D6] p-2 text-[#351912]">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setDropdownOpen(false)}
                              className="block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-[#F5B51B]/35"
                            >
                              <span className="block text-sm font-extrabold text-[#351912]">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-[#5E382E]">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-11 items-center py-2 text-[13px] font-bold tracking-wide whitespace-nowrap transition-colors xl:text-sm ${
                    active
                      ? "text-[#F5B51B]"
                      : "text-[#FFF1D6] hover:text-[#F5B51B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Mustard Bulk CTA */}
          <div className="hidden shrink-0 lg:block">
            <Link
              href="/contact"
              className="retro-shadow inline-flex min-h-11 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-2.5 text-[11px] font-extrabold tracking-wider whitespace-nowrap text-[#351912] uppercase transition-transform hover:-translate-y-0.5 xl:px-5 xl:text-xs"
            >
              <span>{SITE_COPY.header.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Menu */}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
