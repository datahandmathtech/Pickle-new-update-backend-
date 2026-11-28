import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_COPY } from "@/content/siteCopy";
import { Barni3DShowcase } from "@/components/Barni3DShowcase";

export function RetroManifestoBand() {
  const m = SITE_COPY.manifesto;
  return (
    <section className="retro-lattice overflow-hidden border-y-2 border-[#351912] bg-[#9B0910] px-4 py-16 text-center text-[#FFF1D6] sm:px-6 sm:py-24">
      <div data-scroll-band className="mx-auto max-w-4xl will-change-transform">
        <span className="retro-shadow-sm retro-sticker-hover inline-block rotate-[-2deg] border-2 border-[#351912] bg-[#F5B51B] px-4 py-1.5 text-xs font-extrabold tracking-[0.2em] text-[#351912] uppercase transition-transform hover:rotate-0">
          {m.signature}
        </span>

        <h2 className="font-display mt-6 text-4xl leading-[1.06] font-bold text-[#FFF1D6] sm:text-5xl lg:text-[54px]">
          {m.headline}
        </h2>

        <p className="font-display mt-4 text-xl italic text-[#F5B51B] sm:text-2xl">
          {m.subline}
        </p>

        <div className="mt-8">
          <Link
            href={m.ctaHref}
            className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#FFF1D6] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5 hover:bg-[#F5B51B]"
          >
            <span>{m.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HeritageStorySection() {
  const h = SITE_COPY.heritageSection;
  return (
    <section className="bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="retro-reveal lg:col-span-6">
          <Barni3DShowcase />
        </div>

        <div className="retro-reveal lg:col-span-6">
          <span className="inline-block border-b-2 border-[#B52218] pb-1 text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
            {h.kicker}
          </span>
          <h2 className="font-display mt-4 text-4xl leading-tight font-bold text-[#351912] sm:text-5xl">
            {h.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#573228]">{h.body}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#351912]/20 py-5 sm:grid-cols-2">
            <div>
              <p className="font-display text-2xl font-bold text-[#B52218]">Since 1994</p>
              <p className="mt-1 text-xs font-semibold text-[#573228]">
                Mewari culinary food-making legacy
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#B52218]">10+ Years</p>
              <p className="mt-1 text-xs font-semibold text-[#573228]">
                Serving Udaipur’s hospitality kitchens
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link
              href={h.ctaHref}
              className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5"
            >
              <span>{h.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden border-2 border-[#351912] bg-[#FFF1D6] sm:block">
              <Image
                src={h.image}
                alt={h.imageAlt}
                width={192}
                height={128}
                loading="eager"
                className="block h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QualityApproachSection() {
  const q = SITE_COPY.qualitySection;
  return (
    <section className="border-y-2 border-[#351912] bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="retro-reveal lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
              {q.kicker}
            </span>
            <span className="retro-shadow-sm inline-block rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3 py-0.5 text-[11px] font-extrabold text-[#351912]">
              {q.microCopy}
            </span>
          </div>

          <h2 className="font-display mt-4 text-4xl leading-tight font-bold text-[#351912] sm:text-5xl">
            {q.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#573228]">{q.body}</p>

          <div className="mt-7">
            <Link
              href={q.ctaHref}
              className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#B52218] px-6 py-3 text-sm font-extrabold text-[#FFF1D6] transition-transform hover:-translate-y-0.5"
            >
              <span>{q.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#F5B51B]" />
            </Link>
          </div>
        </div>

        <div data-scroll-3d className="lg:col-span-6">
          <div className="retro-shadow relative overflow-hidden border-2 border-[#351912] bg-white p-3 transition-transform duration-300 hover:-translate-y-1">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#351912] bg-[#FFF1D6]">
              <div data-parallax-img className="h-full w-full scale-[1.12]">
                <Image
                  src={q.image}
                  alt={q.imageAlt}
                  width={960}
                  height={720}
                  loading="eager"
                  className="block h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
