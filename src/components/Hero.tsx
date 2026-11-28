import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SITE_COPY } from "@/content/siteCopy";
import { Hero3DArchRig, Hero3DSpiceCanvas } from "@/components/Hero3DScene";

function Starburst({
  rays = 12,
  className = "h-5 w-5 text-[#F5B51B]",
}: {
  rays?: number;
  className?: string;
}) {
  const lines = Array.from({ length: rays }, (_, idx) => {
    const angle = (idx * 360) / rays;
    return (
      <line
        key={idx}
        x1="12"
        y1="2"
        x2="12"
        y2="22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        transform={`rotate(${angle} 12 12)`}
      />
    );
  });
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {lines}
    </svg>
  );
}

export function Hero() {
  const h = SITE_COPY.hero;

  return (
    <section
      data-hero-section
      className="relative overflow-hidden bg-[#B52218] text-[#FFF1D6]"
    >
      {/* Right-half diamond lattice texture matching approved Retro Pop layout */}
      <div
        aria-hidden="true"
        className="retro-lattice pointer-events-none absolute inset-y-0 right-0 w-full opacity-95 lg:w-[48%]"
      />

      {/* Interactive 3D Floating Spices & Golden Starburst Particle Depth */}
      <Hero3DSpiceCanvas />

      {/* Oversized Subtle CHATPATA Watermark (scroll-scrubbed) */}
      <div
        aria-hidden="true"
        className="retro-watermark font-display pointer-events-none absolute right-2 bottom-2 hidden text-[110px] leading-none font-extrabold tracking-wider text-[#9B0910]/65 select-none lg:block xl:text-[140px]"
      >
        {h.watermarkWord}
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 px-4 pt-8 pb-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pt-10 lg:pb-14">
        {/* Left Copy Column */}
        <div className="retro-hero-copy lg:col-span-6">
          <div className="flex items-center gap-3 text-[11px] font-extrabold tracking-[0.2em] text-[#FFF1D6]/90 uppercase">
            <span className="h-[2px] w-7 bg-[#F5B51B]" />
            <span>{h.eyebrow}</span>
          </div>

          <h1 className="font-display mt-5 text-[40px] leading-[1.03] font-bold tracking-tight text-[#FFF1D6] sm:text-[56px] lg:text-[68px]">
            {h.headlineLead}{" "}
            <span className="block italic text-[#F5B51B]">{h.headlineAccent}</span>
          </h1>

          {/* Khatta. Teekha. Chatpata. REPEAT! */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Starburst rays={8} className="h-4 w-4 shrink-0 text-[#F5B51B]" />
            <span className="text-base font-extrabold tracking-wide text-[#FFF1D6] sm:text-lg">
              {h.tickerPrefix}
            </span>
            <span className="retro-shadow-sm retro-sticker-hover inline-block -rotate-2 border-2 border-[#351912] bg-[#F5B51B] px-2.5 py-0.5 text-xs font-extrabold tracking-wider text-[#351912] uppercase transition-transform hover:rotate-0">
              {h.stickerRepeat}
            </span>
          </div>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#FFF1D6]/90 sm:text-base">
            {h.body}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href={h.primaryCta.href}
              className="retro-shadow inline-flex min-h-12 items-center gap-3 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5"
            >
              <span>{h.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href={h.secondaryCta.href}
              className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[#FFF1D6]/75 pb-1 text-sm font-bold text-[#FFF1D6] transition-colors hover:border-[#F5B51B] hover:text-[#F5B51B]"
            >
              <span>{h.secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Hospitality Footnote */}
          <div className="mt-10 flex items-center gap-4 border-t border-[#FFF1D6]/20 pt-6">
            <Starburst rays={16} className="h-8 w-8 shrink-0 text-[#F5B51B]" />
            <div className="text-xs leading-snug">
              <p className="font-semibold text-[#FFF1D6]/90">{h.footnoteTitle}</p>
              <p className="mt-0.5 font-extrabold text-[#FFF1D6]">{h.footnoteSub}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Perspective Arched Barni Rig */}
        <div className="retro-arch-frame relative mx-auto flex w-full max-w-[400px] flex-col items-center lg:col-span-6 lg:max-w-[440px]">
          <Hero3DArchRig>
            <div data-hero-arch-photo className="relative w-full pt-8 pb-6" style={{ perspective: "1200px" }}>
              {/* Tilted Top-Left Sticker floating forward */}
              <div
                data-scroll-float="-28"
                data-scroll-rotate="4"
                className="retro-shadow-sm pointer-events-none absolute top-4 left-1 z-20 -rotate-6 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1.5 text-center text-[11px] leading-tight font-extrabold tracking-wider text-[#351912] uppercase sm:left-4"
              >
                OLD-SCHOOL
                <span className="block">FLAVOUR</span>
              </div>

              {/* Tilted Top-Right Callout + Starburst */}
              <div
                data-scroll-float="-20"
                className="pointer-events-none absolute top-2 right-2 z-20 flex flex-col items-end text-right sm:right-4"
              >
                <Starburst rays={10} className="mb-1 h-9 w-9 text-[#F5B51B]" />
                <p className="font-display -rotate-3 text-sm leading-tight font-semibold italic text-[#FFF1D6] sm:text-base">
                  {h.calloutArch}
                </p>
              </div>

              {/* Outer Thin Mustard Arch Line */}
              <div className="relative mx-auto w-[88%] sm:w-[78%]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 -rotate-1 rounded-t-[240px] border border-[#F5B51B]/65 sm:-inset-4"
                />

                {/* Orange Retro Backing Frame */}
                <div className="group relative rounded-t-[230px] bg-[#E36C27] p-4 pb-6 shadow-xl sm:p-6 sm:pb-8">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[200px] border-2 border-[#FFF1D6] bg-[#FFF1D6]">
                    <div data-parallax-img className="h-full w-full scale-[1.12]">
                      <Image
                        src="/images/hero-barni-pickle.webp"
                        alt="Traditional glazed ceramic barni filled with spicy Rajasthani mango pickle"
                        width={900}
                        height={1200}
                        priority
                        className="block h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Circular 1994 Seal floating forward */}
                <div
                  data-scroll-float="24"
                  data-scroll-rotate="12"
                  className="retro-shadow-sm pointer-events-none absolute -bottom-4 -left-2 z-20 flex h-22 w-22 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-[#351912] bg-[#F5B51B] p-1 text-center text-[#351912] sm:-bottom-5 sm:-left-4 sm:h-28 sm:w-28"
                >
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#351912]/70">
                    <span className="font-display text-lg leading-none font-extrabold sm:text-2xl">
                      {h.sealYear}
                    </span>
                    <span className="mt-1 px-1 text-[8px] leading-tight font-extrabold tracking-wider uppercase sm:text-[9px]">
                      {h.sealSub}
                    </span>
                  </div>
                </div>

                {/* Tilted Spice Cutout Polaroid Card floating forward */}
                <div
                  data-scroll-float="26"
                  data-scroll-rotate="-3"
                  className="retro-shadow-sm pointer-events-none absolute -right-2 -bottom-5 z-20 w-24 rotate-6 overflow-hidden border-[3px] border-[#FFF1D6] bg-[#FFF1D6] shadow-xl sm:-right-5 sm:-bottom-6 sm:w-36"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF1D6]">
                    <Image
                      src="/images/retro-spices-kitchen.webp"
                      alt="Traditional ground red chilli, turmeric and coriander spices"
                      width={600}
                      height={450}
                      priority
                      className="block h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-8 text-center text-[11px] font-extrabold tracking-[0.26em] text-[#FFF1D6]/90 uppercase">
              {h.archCaption}
            </p>
          </Hero3DArchRig>
        </div>
      </div>

      {/* 4-Color Retro Bottom Strip matching approved screenshot */}
      <div className="grid h-2 w-full grid-cols-4">
        <div className="bg-[#F5B51B]" />
        <div className="bg-[#E36C27]" />
        <div className="bg-[#2E6F40]" />
        <div className="bg-[#F5B51B]" />
      </div>
    </section>
  );
}
