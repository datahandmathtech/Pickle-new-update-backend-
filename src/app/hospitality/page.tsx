import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PAGE_COPY } from "@/content/siteCopy";
import { buildRouteMetadata } from "@/content/seo";

export const metadata = buildRouteMetadata("/hospitality");

const PILLAR_PHOTOS = [
  {
    src: "/images/studio-barni-stoneware.webp",
    alt: "Glazed stoneware ceramic barni overflowing with Mewari mango pickle",
  },
  {
    src: "/images/retro-table-hospitality.webp",
    alt: "Indian boutique dining room table with pickles, crystal murabba and khakhra",
  },
  {
    src: "/images/pantry-quality.webp",
    alt: "Prepared Rajasthani ingredients and traditional tasting crocks",
  },
];

export default function HospitalityPage() {
  const c = PAGE_COPY.hospitality;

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
                  src="/images/hospitality-buffet.webp"
                  alt="Boutique Udaipur hotel hospitality dining counter with brass pickle bowls and roasted papad"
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
        <h2 className="font-display text-3xl font-bold text-[#351912] sm:text-4xl">
          {c.bringHeading}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {c.pillars.map((p, idx) => {
            const photo = PILLAR_PHOTOS[idx] || PILLAR_PHOTOS[0];
            return (
              <div
                key={p.title}
                className="retro-reveal retro-shadow flex flex-col overflow-hidden border-2 border-[#351912] bg-white"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[#351912] bg-[#FFF1D6]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={500}
                    loading="eager"
                    className="block h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block border border-[#351912] bg-[#F5B51B] px-2.5 py-0.5 text-xs font-extrabold">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-bold text-[#351912]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#573228]">{p.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 border-t-2 border-[#351912]/20 pt-14">
          <h2 className="font-display text-3xl font-bold text-[#351912] sm:text-4xl">
            {c.processHeading}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {c.steps.map((stepText, idx) => (
              <div
                key={idx}
                className="retro-reveal retro-shadow border-2 border-[#351912] bg-[#FFF1D6] p-6"
              >
                <span className="inline-block bg-[#B52218] px-3 py-1 text-xs font-extrabold tracking-widest text-[#FFF1D6] uppercase">
                  STEP {idx + 1}
                </span>
                <p className="mt-4 text-base leading-relaxed font-semibold text-[#351912]">
                  {stepText}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-7 py-3.5 text-sm font-extrabold text-[#351912]"
            >
              <span>Start a Hospitality Partnership Enquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
