"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles, Play, Pause } from "lucide-react";

interface BarniAngleSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

const HERITAGE_SLIDES: BarniAngleSlide[] = [
  {
    id: "stoneware-barni",
    tag: "01 · SIGNATURE CROCK",
    title: "Hand-Glazed Mewari Barni",
    subtitle: "Chestnut brown & speckled stoneware brimming with spiced mango pickle",
    src: "/images/studio-barni-stoneware.webp",
    alt: "Glazed stoneware ceramic barni overflowing with spiced Rajasthani mango pickle and brass spoon",
  },
  {
    id: "courtyard-curing",
    tag: "02 · 1994 LEGACY",
    title: "Traditional Batch Preparation",
    subtitle: "Freshly sliced raw mangoes beside sun-cured heritage stoneware crocks",
    src: "/images/retro-heritage-barnis.webp",
    alt: "Mewari courtyard with glazed stoneware barnis and whole regional pickling spices",
  },
  {
    id: "hospitality-assortment",
    tag: "03 · 24 PICKLE VARIETIES",
    title: "Royal Brass Thali Service",
    subtitle: "Mango, Ker Sangri, Lehsun & Lemon paired cleanly for dining tables",
    src: "/images/pickles-hospitality-spread.webp",
    alt: "Hammered brass bowls of Mewari pickles served alongside terracotta barnis",
  },
  {
    id: "hotel-buffet",
    tag: "04 · UDAIPUR HOTELS",
    title: "Hospitality Buffet Readiness",
    subtitle: "Ready-to-plate accompaniments trusted by boutique kitchens for over a decade",
    src: "/images/hospitality-buffet.webp",
    alt: "Boutique Rajasthani hospitality dining counter displaying pickles, papad and condiments",
  },
];

function getCard3DStyle(rel: number, total: number): React.CSSProperties {
  // rel ranges from 0..total-1 relative to activeIndex
  if (rel === 0) {
    return {
      transform: "perspective(1200px) translate3d(0%, 0px, 0px) rotateY(0deg) scale(1)",
      opacity: 1,
      zIndex: 25,
    };
  }
  if (rel === 1) {
    return {
      transform: "perspective(1200px) translate3d(14%, 8px, -110px) rotateY(-14deg) scale(0.9)",
      opacity: 0.65,
      zIndex: 15,
    };
  }
  if (rel === total - 1) {
    return {
      transform: "perspective(1200px) translate3d(-14%, 8px, -110px) rotateY(14deg) scale(0.9)",
      opacity: 0.65,
      zIndex: 15,
    };
  }
  return {
    transform: "perspective(1200px) translate3d(0%, 16px, -210px) rotateY(0deg) scale(0.82)",
    opacity: 0,
    zIndex: 5,
    pointerEvents: "none",
  };
}

export function Barni3DShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERITAGE_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const current = HERITAGE_SLIDES[activeIndex];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      window.innerWidth < 1024 ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const goPrev = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev - 1 + HERITAGE_SLIDES.length) % HERITAGE_SLIDES.length);
  };

  const goNext = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev + 1) % HERITAGE_SLIDES.length);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 38) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div style={{ perspective: "1400px" }} data-scroll-3d className="w-full">
      <div
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="retro-shadow overflow-hidden border-2 border-[#351912] bg-[#B52218] will-change-transform"
      >
        {/* Top Interactive Chrome Header */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#351912] bg-[#9B0910] px-4 py-2.5 text-[11px] font-extrabold tracking-widest text-[#FFF1D6] uppercase">
          <span className="inline-flex items-center gap-1.5 text-[#F5B51B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              Heritage 3D Deck · {activeIndex + 1}/{HERITAGE_SLIDES.length}
            </span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous showcase photo"
              className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center border border-[#FFF1D6]/40 bg-[#B52218] text-[#FFF1D6] hover:border-[#F5B51B] hover:text-[#F5B51B]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next showcase photo"
              className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center border border-[#FFF1D6]/40 bg-[#B52218] text-[#FFF1D6] hover:border-[#F5B51B] hover:text-[#F5B51B]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1 border border-[#FFF1D6]/40 bg-[#B52218] px-3 text-[10px] font-bold text-[#FFF1D6] hover:border-[#F5B51B] hover:text-[#F5B51B]"
            >
              {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{autoPlay ? "Auto" : "Paused"}</span>
            </button>
          </div>
        </div>

        {/* 3D Stacked Perspective Coverflow Photo Stage */}
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          style={{ perspective: "1200px" }}
          className="retro-lattice relative aspect-[4/3] w-full touch-pan-y overflow-hidden bg-[#351912] p-3 select-none sm:p-4"
        >
          <div className="relative h-full w-full">
            {HERITAGE_SLIDES.map((slide, idx) => {
              const total = HERITAGE_SLIDES.length;
              const rel = (idx - activeIndex + total) % total;
              const style3D = getCard3DStyle(rel, total);
              const isFront = rel === 0;

              return (
                <div
                  key={slide.id}
                  onClick={() => {
                    if (!isFront) {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    ...style3D,
                    transition:
                      "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                  }}
                  className={`absolute inset-0 overflow-hidden border-2 border-[#FFF1D6] bg-[#351912] shadow-2xl ${
                    isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={1200}
                    height={900}
                    priority={idx === 0}
                    className="block h-full w-full object-cover object-center"
                  />
                </div>
              );
            })}
          </div>

          {/* Interactive 3D light glare sheen */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,241,214,0.22), transparent 55%)`,
            }}
            className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          />

          {/* Floating Bottom Gradient + Retro Caption Overlay */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-30 bg-gradient-to-t from-[#351912]/95 via-[#351912]/65 to-transparent px-4 pt-10 pb-3.5 text-[#FFF1D6] sm:inset-x-4 sm:bottom-4">
            <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#351912] uppercase">
              {current.tag}
            </span>
            <h3 className="font-display mt-2 text-xl leading-tight font-bold text-[#FFF1D6] sm:text-2xl">
              {current.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#FFF1D6]/85">{current.subtitle}</p>
          </div>
        </div>

        {/* Interactive 4-Angle Thumbnail Strip */}
        <div className="relative z-30 grid grid-cols-4 gap-2 border-t-2 border-[#351912] bg-[#FFF1D6] p-2.5">
          {HERITAGE_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex(idx);
                }}
                aria-label={`View ${slide.title}`}
                className={`group relative aspect-[4/3] min-h-11 cursor-pointer overflow-hidden border-2 transition-all ${
                  active
                    ? "scale-[1.03] border-[#B52218] ring-2 ring-[#F5B51B]"
                    : "border-[#351912]/60 opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.title}
                  width={300}
                  height={225}
                  loading="eager"
                  className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
