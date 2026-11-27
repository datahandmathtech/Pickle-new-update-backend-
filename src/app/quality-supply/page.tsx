import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckSquare } from "lucide-react";
import { BUSINESS_INFO, PAGE_COPY } from "@/content/siteCopy";
import { buildRouteMetadata } from "@/content/seo";

export const metadata = buildRouteMetadata("/quality-supply");

export default function QualitySupplyPage() {
  const c = PAGE_COPY.qualitySupply;

  return (
    <div className="bg-[#FFF1D6]">
      <section className="retro-lattice border-b-2 border-[#351912] bg-[#B52218] px-4 py-14 text-[#FFF1D6] sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#351912] uppercase">
              {c.eyebrow}
            </span>
            <h1 className="font-display mt-5 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
              {c.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FFF1D6]/90 sm:text-lg">
              {c.lead}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="retro-shadow border-2 border-[#351912] bg-[#E36C27] p-3">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#351912] bg-[#FFF1D6]">
                <Image
                  src="/images/pantry-quality.webp"
                  alt="Mewar pantry preparation table with ceramic barnis and whole regional spices"
                  width={960}
                  height={720}
                  priority
                  className="block h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-[#351912] sm:text-4xl">
              {c.detailsHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#573228]">{c.detailsBody}</p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {c.specTopics.map((topic) => (
                <div
                  key={topic}
                  className="flex items-start gap-2.5 border-2 border-[#351912] bg-white p-4 text-sm font-semibold text-[#351912]"
                >
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#B52218]" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="retro-shadow border-2 border-[#351912] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#351912]">
                {c.questionsHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#573228]">{c.questionsBody}</p>

              <div className="mt-6 border-t border-[#351912]/15 pt-5 text-xs leading-relaxed text-[#573228]">
                <p>
                  <strong className="text-[#351912]">Legal Firm / Operator:</strong>{" "}
                  {BUSINESS_INFO.legalFirm}
                </p>
                <p>
                  <strong className="text-[#351912]">FSSAI Licence No.:</strong>{" "}
                  {BUSINESS_INFO.fssaiLicence}
                </p>
                <p>
                  <strong className="text-[#351912]">GSTIN:</strong> {BUSINESS_INFO.gstin}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="retro-shadow flex min-h-12 w-full items-center justify-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-5 py-3 text-sm font-extrabold text-[#351912]"
                >
                  <span>Request Product Specifications</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="retro-shadow border-2 border-[#351912] bg-white p-3">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#351912]">
                <Image
                  src="/images/cat-rajasthani.webp"
                  alt="Sun-cured handmade Rajasthani specialities prepared for hospitality kitchens"
                  width={800}
                  height={600}
                  loading="eager"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
