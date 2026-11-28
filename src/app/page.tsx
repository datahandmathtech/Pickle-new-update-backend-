import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS_INFO, SITE_COPY } from "@/content/siteCopy";
import { CATEGORIES } from "@/content/products";
import { buildRouteMetadata } from "@/content/seo";
import { Hero } from "@/components/Hero";
import { FlavourTicker } from "@/components/FlavourTicker";
import { CollectionCard } from "@/components/CollectionCard";
import {
  HeritageStorySection,
  QualityApproachSection,
  RetroManifestoBand,
} from "@/components/HeritageStory";
import {
  HospitalityBenefitsSection,
  SourcingProcessSection,
} from "@/components/HospitalityBenefits";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TrackedEmailLink, TrackedPhoneLink } from "@/components/TrackedLinks";

export const metadata = buildRouteMetadata("/");

export default function HomePage() {
  const sig = SITE_COPY.signatureCollection;
  const enq = SITE_COPY.enquiryBand;

  return (
    <>
      {/* 02. Hero */}
      <Hero />

      {/* 03. Animated Flavour Ticker */}
      <FlavourTicker />

      {/* 04 & 05. Signature Collection + 3 Collection Cards */}
      <section className="bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1260px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-block border-b-2 border-[#B52218] pb-1 text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
                {sig.kicker}
              </span>
              <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#351912] sm:text-5xl">
                {sig.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#573228]">
                {sig.intro}
              </p>
            </div>

            <Link
              href="/products"
              className="retro-shadow inline-flex min-h-12 shrink-0 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5"
            >
              <span>{sig.exploreAllLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {sig.cards.map((card) => (
              <CollectionCard key={card.number} {...card} />
            ))}
          </div>

          {/* All 9 Categories Visual Pantry Grid */}
          <div className="mt-16 border-t-2 border-[#351912]/20 pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
                  86 NAMED CULINARY VARIETIES
                </span>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#351912] sm:text-3xl">
                  Browse All 9 Foodservice Categories
                </h3>
              </div>
              <Link
                href="/products#register"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-[#B52218] uppercase underline hover:text-[#351912]"
              >
                <span>Open Full 86-Item Directory</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const targetHref =
                  cat.collectionRoute === "other-specialities"
                    ? `/products?category=${cat.key}#register`
                    : `/products/${cat.collectionRoute}`;
                return (
                  <Link
                    key={cat.key}
                    href={targetHref}
                    data-scroll-3d
                    className="retro-shadow-sm group flex items-center gap-4 border-2 border-[#351912] bg-white p-3 transition-transform hover:-translate-y-0.5 hover:bg-[#F5B51B]/20"
                  >
                    <div className="aspect-[4/3] w-28 shrink-0 overflow-hidden border border-[#351912] bg-[#FFF1D6]">
                      <div data-parallax-img className="h-full w-full scale-[1.12]">
                        <Image
                          src={cat.heroImage}
                          alt={cat.title}
                          width={240}
                          height={180}
                          loading="eager"
                          className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-lg leading-tight font-bold text-[#351912] group-hover:text-[#B52218]">
                        {cat.title}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#573228]">
                        {cat.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B52218]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 06. Retro Manifesto */}
      <RetroManifestoBand />

      {/* 07. Our Heritage */}
      <HeritageStorySection />

      {/* 08. Hospitality Promise */}
      <HospitalityBenefitsSection />

      {/* 09. Quality / Approach */}
      <QualityApproachSection />

      {/* 10. Sourcing Process */}
      <SourcingProcessSection />

      {/* 11. Hotel Enquiry Section */}
      <section
        id="enquiry"
        className="retro-lattice border-t-2 border-[#351912] bg-[#B52218] px-4 py-16 text-[#FFF1D6] sm:px-6 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#351912] uppercase">
              {enq.kicker}
            </span>

            <h2 className="font-display mt-5 text-4xl leading-tight font-bold text-[#FFF1D6] sm:text-5xl">
              {enq.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#FFF1D6]/90">
              {enq.body}
            </p>

            {/* Sales Contact Particulars */}
            <div className="retro-shadow mt-8 border-2 border-[#351912] bg-[#9B0910] p-6">
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#F5B51B] uppercase">
                Sales &amp; Procurement Desk
              </p>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
                  <div className="flex flex-col gap-1">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <TrackedPhoneLink
                        key={phone.href}
                        href={phone.href}
                        label={phone.display}
                        location="home_enquiry"
                        className="font-bold text-[#FFF1D6] hover:text-[#F5B51B]"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F5B51B]" />
                  <TrackedEmailLink
                    href={BUSINESS_INFO.email.href}
                    label={BUSINESS_INFO.email.display}
                    location="home_enquiry"
                    className="font-bold text-[#FFF1D6] hover:text-[#F5B51B]"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B51B]" />
                  <span className="text-xs leading-relaxed text-[#FFF1D6]/90">
                    {BUSINESS_INFO.officeAddress}
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-[#FFF1D6]/20 pt-3 text-[11px] text-[#FFF1D6]/85">
                <p>
                  Operator: <strong>{BUSINESS_INFO.legalFirm}</strong>
                </p>
                <p>
                  FSSAI Lic No. {BUSINESS_INFO.fssaiLicence} &middot; GSTIN {BUSINESS_INFO.gstin}
                </p>
              </div>
            </div>

            {/* Visual Pantry Strip in Enquiry Column */}
            <div className="retro-shadow mt-6 grid grid-cols-2 gap-3 border-2 border-[#351912] bg-white p-3">
              <div className="aspect-[4/3] overflow-hidden border border-[#351912]">
                <Image
                  src="/images/cat-chutneys.webp"
                  alt="Artisanal Rajasthani Lehsun, Lemon and Tomato Chutneys"
                  width={480}
                  height={360}
                  loading="eager"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden border border-[#351912]">
                <Image
                  src="/images/cat-mukhwas.webp"
                  alt="Royal Rajasthani Mukhwas, Amla Candy and Paan delicacies in brass bowls"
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
                <div className="border-2 border-[#351912] bg-[#FFF1D6] p-8 text-sm font-bold text-[#351912]">
                  Loading hotel supply enquiry form...
                </div>
              }
            >
              <EnquiryForm originLabel="homepage" />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
