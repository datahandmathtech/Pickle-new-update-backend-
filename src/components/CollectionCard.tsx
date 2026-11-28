"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface CollectionCardProps {
  number: string;
  sticker: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export function CollectionCard({
  number,
  sticker,
  title,
  description,
  href,
  ctaLabel,
  image,
  imageAlt,
}: CollectionCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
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
      rx: (0.5 - ny) * 10,
      ry: (nx - 0.5) * 10,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
      active: true,
    });
  };

  return (
    <div style={{ perspective: "1200px" }} data-scroll-3d className="h-full">
      <article
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
            tilt.active ? -4 : 0
          }px)`,
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="retro-shadow group flex h-full flex-col justify-between border-2 border-[#351912] bg-white will-change-transform"
      >
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#351912] bg-[#FFF1D6]">
            <div data-parallax-img className="h-full w-full scale-[1.12]">
              <Image
                src={image}
                alt={imageAlt}
                width={800}
                height={600}
                priority
                className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Dynamic 3D Specular Highlight on Hover */}
            <div
              aria-hidden="true"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,241,214,0.28), transparent 60%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />

            <span className="retro-shadow-sm absolute top-3 left-3 border-2 border-[#351912] bg-[#FFF1D6] px-2.5 py-1 text-xs font-extrabold tracking-widest text-[#351912]">
              {number}
            </span>
          </div>

          <div className="p-6">
            <span className="retro-shadow-sm retro-sticker-hover inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#351912] uppercase transition-transform group-hover:rotate-0">
              {sticker}
            </span>

            <h3 className="font-display mt-4 text-2xl font-bold text-[#351912] sm:text-3xl">
              <Link href={href} className="hover:text-[#B52218]">
                {title}
              </Link>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5D362B] sm:text-[15px]">
              {description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#351912]/15 bg-[#FFF1D6]/60 px-6 py-4">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold text-[#B52218] hover:text-[#9B0910]"
          >
            <span>View Range</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <Link
            href={`/contact?category=${encodeURIComponent(title)}`}
            className="inline-flex min-h-11 items-center border-b-2 border-[#351912] text-xs font-extrabold tracking-wider text-[#351912] uppercase hover:border-[#B52218] hover:text-[#B52218]"
          >
            {ctaLabel}
          </Link>
        </div>
      </article>
    </div>
  );
}
