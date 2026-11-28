import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_COPY } from "@/content/siteCopy";

const PILLAR_MEDIA = [
  {
    src: "/images/studio-barni-stoneware.webp",
    alt: "Glazed ceramic stoneware barni brimming with Mewari mango pickle",
  },
  {
    src: "/images/hospitality-buffet.webp",
    alt: "Udaipur hospitality buffet station serving pickles and roasted papad in brassware",
  },
  {
    src: "/images/pantry-quality.webp",
    alt: "Mewar pantry preparation with stoneware barnis and whole regional spices",
  },
];

const STEP_MEDIA = [
  {
    src: "/images/cat-rajasthani.webp",
    alt: "Sun-dried handmade Rajasthani pantry specialities in cane and brass baskets",
  },
  {
    src: "/images/cat-chutneys.webp",
    alt: "Traditional Rajasthani chutneys in brass and terracotta katoris",
  },
  {
    src: "/images/cat-sharbat.webp",
    alt: "Ruby rose sharbat and green khus sharbat on brass courtyard platter",
  },
];

export function HospitalityBenefitsSection() {
  const hosp = SITE_COPY.hospitalitySection;
  return (
    <section className="bg-[#B52218] px-4 py-16 text-[#FFF1D6] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1260px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-[0.2em] text-[#F5B51B] uppercase">
              {hosp.kicker}
            </span>
            <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#FFF1D6] sm:text-5xl">
              {hosp.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#FFF1D6]/90">
              {hosp.intro}
            </p>
          </div>

          <Link
            href={hosp.ctaHref}
            className="retro-shadow inline-flex min-h-12 shrink-0 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5"
          >
            <span>{hosp.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {hosp.pillars.map((pillar, idx) => {
            const media = PILLAR_MEDIA[idx] || PILLAR_MEDIA[0];
            return (
              <div
                key={pillar.number}
                data-scroll-3d
                className="retro-shadow group flex flex-col overflow-hidden border-2 border-[#351912] bg-[#FFF1D6] text-[#351912]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[#351912] bg-[#351912]">
                  <div data-parallax-img className="h-full w-full scale-[1.12]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={800}
                      height={500}
                      loading="eager"
                      className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block border-2 border-[#351912] bg-[#F5B51B] px-2.5 py-0.5 text-xs font-extrabold tracking-widest">
                    {pillar.number}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-bold">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#573228]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SourcingProcessSection() {
  const proc = SITE_COPY.sourcingProcess;
  return (
    <section className="bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1260px]">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
            {proc.kicker}
          </span>
          <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#351912] sm:text-5xl">
            {proc.heading}
          </h2>
          <p className="mt-3 text-sm font-medium text-[#5E382E]">{proc.note}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {proc.steps.map((item, idx) => {
            const media = STEP_MEDIA[idx] || STEP_MEDIA[0];
            return (
              <div
                key={item.step}
                data-scroll-3d
                className="retro-shadow group flex flex-col overflow-hidden border-2 border-[#351912] bg-white"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-[#351912] bg-[#FFF1D6]">
                  <div data-parallax-img className="h-full w-full scale-[1.12]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={800}
                      height={500}
                      loading="eager"
                      className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block border border-[#351912] bg-[#B52218] px-3 py-1 text-xs font-extrabold tracking-widest text-[#FFF1D6] uppercase">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-bold text-[#351912]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#573228]">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            href={proc.ctaHref}
            className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5"
          >
            <span>{proc.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
