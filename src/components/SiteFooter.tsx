import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS_INFO, SITE_COPY } from "@/content/siteCopy";
import { TrackedEmailLink, TrackedPhoneLink } from "@/components/TrackedLinks";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#351912] bg-[#9B0910] text-[#FFF1D6]">
      <div className="mx-auto max-w-[1260px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Legal Firm */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <img
                src="/brand/indras-delicacy-logo.svg"
                alt="Indra’s Delicacy"
                width={215}
                height={65}
                className="h-14 w-auto"
              />
            </Link>
            <p className="font-display mt-4 text-lg italic text-[#F5B51B]">
              {SITE_COPY.footer.tagline}
            </p>
            <div className="mt-5 space-y-1 text-xs leading-relaxed text-[#FFF1D6]/85">
              <p>
                <strong>Brand:</strong> {BUSINESS_INFO.brandName}
              </p>
              <p>
                <strong>Legal Firm / Operator:</strong> {BUSINESS_INFO.legalFirm}
              </p>
              <p>
                <strong>FSSAI Licence No.:</strong> {BUSINESS_INFO.fssaiLicence}
              </p>
              <p>
                <strong>GSTIN:</strong> {BUSINESS_INFO.gstin}
              </p>
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold tracking-[0.2em] text-[#F5B51B] uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/" className="hover:text-[#F5B51B]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/our-heritage" className="hover:text-[#F5B51B]">
                  Our Heritage
                </Link>
              </li>
              <li>
                <Link href="/hospitality" className="hover:text-[#F5B51B]">
                  Hospitality Supply
                </Link>
              </li>
              <li>
                <Link href="/quality-supply" className="hover:text-[#F5B51B]">
                  Quality &amp; Supply
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5B51B]">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold tracking-[0.2em] text-[#F5B51B] uppercase">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/products" className="hover:text-[#F5B51B]">
                  All Collections (9 Categories)
                </Link>
              </li>
              <li>
                <Link href="/products/pickles" className="hover:text-[#F5B51B]">
                  Heritage Pickles
                </Link>
              </li>
              <li>
                <Link href="/products/handmade-papad" className="hover:text-[#F5B51B]">
                  Handmade Papad
                </Link>
              </li>
              <li>
                <Link href="/products/spices-masalas" className="hover:text-[#F5B51B]">
                  Spices &amp; Masalas
                </Link>
              </li>
              <li>
                <Link href="/products/other-specialities" className="hover:text-[#F5B51B]">
                  Other Specialities
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold tracking-[0.2em] text-[#F5B51B] uppercase">
              Hospitality Sales Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
                <div className="flex flex-col gap-1">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <TrackedPhoneLink
                      key={phone.href}
                      href={phone.href}
                      label={phone.display}
                      location="footer"
                      className="font-bold hover:text-[#F5B51B]"
                    />
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F5B51B]" />
                <TrackedEmailLink
                  href={BUSINESS_INFO.email.href}
                  label={BUSINESS_INFO.email.display}
                  location="footer"
                  className="font-bold hover:text-[#F5B51B]"
                />
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
                <span className="text-xs leading-relaxed text-[#FFF1D6]/90">
                  {BUSINESS_INFO.officeAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#FFF1D6]/20 pt-6 text-xs text-[#FFF1D6]/80 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.legalFirm} ({BUSINESS_INFO.brandName}).
            All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5 font-semibold">
            <Link href="/privacy" className="hover:text-[#F5B51B]">
              Privacy &amp; Enquiry Data
            </Link>
            <Link href="/terms" className="hover:text-[#F5B51B]">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
