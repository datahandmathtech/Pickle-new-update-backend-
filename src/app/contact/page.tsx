import React, { Suspense } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Shield } from "lucide-react";
import { BUSINESS_INFO, PAGE_COPY } from "@/content/siteCopy";
import { buildRouteMetadata } from "@/content/seo";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TrackedEmailLink, TrackedPhoneLink } from "@/components/TrackedLinks";

export const metadata = buildRouteMetadata("/contact");

export default function ContactPage() {
  const c = PAGE_COPY.contact;

  return (
    <div className="bg-[#FFF1D6]">
      <section className="retro-lattice border-b-2 border-[#351912] bg-[#B52218] px-4 py-14 text-[#FFF1D6] sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1260px]">
          <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#351912] uppercase">
            {c.eyebrow}
          </span>
          <h1 className="font-display mt-5 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
            {c.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#FFF1D6]/90 sm:text-lg">
            {c.lead}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="retro-shadow border-2 border-[#351912] bg-white p-6">
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
                Sales Contacts · Udaipur
              </p>

              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B52218]" />
                  <div>
                    <p className="text-xs font-bold text-[#6B4338] uppercase">Call Sales</p>
                    <div className="mt-1 flex flex-col gap-1">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <TrackedPhoneLink
                          key={phone.href}
                          href={phone.href}
                          label={phone.display}
                          location="contact_page"
                          className="font-extrabold text-[#351912] hover:text-[#B52218]"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B52218]" />
                  <div>
                    <p className="text-xs font-bold text-[#6B4338] uppercase">Email</p>
                    <TrackedEmailLink
                      href={BUSINESS_INFO.email.href}
                      label={BUSINESS_INFO.email.display}
                      location="contact_page"
                      className="mt-1 inline-block font-extrabold text-[#351912] hover:text-[#B52218]"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B52218]" />
                  <div>
                    <p className="text-xs font-bold text-[#6B4338] uppercase">Office</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#573228]">
                      {BUSINESS_INFO.officeAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="retro-shadow border-2 border-[#351912] bg-white p-6">
              <div className="flex items-center gap-2 text-[#B52218]">
                <Shield className="h-4 w-4" />
                <span className="text-xs font-extrabold tracking-widest uppercase">
                  Operator &amp; Licence Particulars
                </span>
              </div>
              <dl className="mt-4 space-y-2 text-sm text-[#573228]">
                <div>
                  <dt className="text-xs font-bold uppercase">Brand</dt>
                  <dd className="font-extrabold text-[#351912]">{BUSINESS_INFO.brandName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase">Legal Firm / Operator</dt>
                  <dd className="font-extrabold text-[#351912]">{BUSINESS_INFO.legalFirm}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase">FSSAI Licence No.</dt>
                  <dd className="font-bold text-[#351912]">{BUSINESS_INFO.fssaiLicence}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase">GSTIN</dt>
                  <dd className="font-bold text-[#351912]">{BUSINESS_INFO.gstin}</dd>
                </div>
              </dl>
            </div>

            <div className="retro-shadow grid grid-cols-2 gap-3 border-2 border-[#351912] bg-white p-3">
              <div className="aspect-[4/3] overflow-hidden border border-[#351912]">
                <Image
                  src="/images/cat-sharbat.webp"
                  alt="Rose and Khus hospitality sharbat glasses on engraved brass tray"
                  width={480}
                  height={360}
                  loading="eager"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-[#351912]">
                <Image
                  src="/images/cat-khakhra.webp"
                  alt="Artisanal crisp Methi and Jeera Khakhra flatbreads with spiced pickle"
                  width={480}
                  height={360}
                  loading="eager"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border-2 border-[#351912] bg-white p-8 text-sm font-bold text-[#351912]">
                  Loading hotel supply enquiry form...
                </div>
              }
            >
              <EnquiryForm originLabel="contact_page" />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
