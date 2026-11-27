import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PAGE_COPY } from "@/content/siteCopy";
import { buildRouteMetadata } from "@/content/seo";

export const metadata = buildRouteMetadata("/our-heritage");

export default function OurHeritagePage() {
  const c = PAGE_COPY.heritage;

  return (
    <div className="bg-[#FFF1D6]">
      {/* Page Hero */}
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

      {/* Main Editorial Story */}
      <section className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="retro-shadow border-2 border-[#351912] bg-[#E36C27] p-3">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#351912] bg-[#FFF1D6]">
                <Image
                  src="/images/retro-heritage-barnis.webp"
                  alt="Sunlit Mewari courtyard with traditional glazed ceramic barnis and green mango preparation"
                  width={960}
                  height={720}
                  priority
                  className="block h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="retro-shadow mt-6 border-2 border-[#351912] bg-white p-5">
              <p className="text-xs font-extrabold tracking-widest text-[#B52218] uppercase">
                Key Distinction
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#573228]">
                <li>
                  <strong className="text-[#351912]">Culinary legacy:</strong> Dating back to 1994
                  in Mewari traditional preparations.
                </li>
                <li>
                  <strong className="text-[#351912]">Hospitality supply:</strong> Over a decade of
                  experience supplying Udaipur’s hotel kitchens.
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            {c.sections.map((section, idx) => (
              <div
                key={section.heading}
                className="border-b-2 border-[#351912]/15 pb-7 last:border-b-0"
              >
                <span className="text-xs font-extrabold tracking-widest text-[#B52218] uppercase">
                  0{idx + 1}
                </span>
                <h2 className="font-display mt-2 text-3xl font-bold text-[#351912] sm:text-4xl">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#573228]">{section.body}</p>
              </div>
            ))}

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/products"
                className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912]"
              >
                <span>Explore Our Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#B52218] px-6 py-3 text-sm font-extrabold text-[#FFF1D6]"
              >
                <span>Discuss Hotel Supply</span>
                <ArrowUpRight className="h-4 w-4 text-[#F5B51B]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
