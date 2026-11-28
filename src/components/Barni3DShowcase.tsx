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
    tag: "SIGNATURE CROCK",
    title: "Hand-Glazed Mewari Barni",
    subtitle: "Chestnut brown & speckled stoneware brimming with spiced mango pickle",
    src: "/images/studio-barni-stoneware.webp",
    alt: "Glazed stoneware ceramic barni overflowing with spiced Rajasthani mango pickle and brass spoon",
  },
  {
    id: "courtyard-curing",
    tag: "1994 LEGACY",
    title: "Traditional Batch Preparation",
    subtitle: "Freshly sliced raw mangoes beside sun-cured heritage stoneware crocks",
    src: "/images/retro-heritage-barnis.webp",
    alt: "Mewari courtyard with glazed stoneware barnis and whole regional pickling spices",
  },
  {
    id: "hospitality-assortment",
    tag: "24 PICKLE VARIETIES",
    title: "Royal Brass Thali Service",
    subtitle: "Mango, Ker Sangri, Lehsun & Lemon paired cleanly for dining tables",
    src: "/images/pickles-hospitality-spread.webp",
    alt: "Hammered brass bowls of Mewari pickles served alongside terracotta barnis",
  },
  {
    id: "hotel-buffet",
    tag: "UDAIPUR HOTELS",
    title: "Hospitality Buffet Readiness",
    subtitle: "Ready-to-plate accompaniments trusted by boutique kitchens for over a decade",
    src: "/images/hospitality-buffet.webp",
    alt: "Boutique Rajasthani hospitality dining counter displaying pickles, papad and condiments",
  },
];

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
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div style={{ perspective: "1300px" }} className="w-full">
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
            <span>Heritage Barni Studio · {activeIndex + 1}/{HERITAGE_SLIDES.length}</span>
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

        {/* Main 4:3 High-Resolution Photo Stage (Swipe gestures scoped strictly here) */}
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className="relative aspect-[4/3] w-full touch-pan-y overflow-hidden bg-[#351912] select-none"
        >
          {HERITAGE_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-500 ease-out ${
                idx === activeIndex
                  ? "z-10 scale-100 opacity-100"
                  : "pointer-events-none z-0 scale-105 opacity-0"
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
          ))}

          {/* Interactive subtle 3D light glint */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,241,214,0.22), transparent 55%)`,
            }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          />

          {/* Floating Bottom Gradient + Retro Caption Overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#351912]/92 via-[#351912]/55 to-transparent px-4 pt-12 pb-4 text-[#FFF1D6]">
            <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#351912] uppercase">
              {current.tag}
            </span>
            <h3 className="font-display mt-2 text-2xl leading-tight font-bold text-[#FFF1D6]">
              {current.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#FFF1D6]/85">{current.subtitle}</p>
          </div>
        </div>

        {/* Interactive 4-Angle Thumbnail Strip */}
        <div className="grid grid-cols-4 gap-2 border-t-2 border-[#351912] bg-[#FFF1D6] p-2.5">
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
                className={`group relative aspect-[4/3] cursor-pointer overflow-hidden border-2 transition-all ${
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
