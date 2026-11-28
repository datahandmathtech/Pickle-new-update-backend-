"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgressMotion() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktopFinePointer =
      window.innerWidth >= 1024 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const updateProgress = () => {
      if (!barRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    if (reducedMotion || !isDesktopFinePointer) {
      // Keep touchscreens, tablets & reduced-motion devices on native browser scroll with zero tap lag
      return () => window.removeEventListener("scroll", updateProgress);
    }

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      prevent: (node) =>
        Boolean(
          node.closest("#mobile-navigation-panel, [data-lenis-prevent], select, textarea")
        ),
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      updateProgress();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>(".retro-hero-copy > *");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 18,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      const heroArch = document.querySelector(".retro-arch-frame");
      if (heroArch) {
        gsap.from(heroArch, {
          y: 22,
          scale: 0.98,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      gsap.utils.toArray<HTMLElement>(".retro-reveal").forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        });
      });

      const watermark = document.querySelector(".retro-watermark");
      if (watermark) {
        gsap.to(watermark, {
          x: -75,
          ease: "none",
          scrollTrigger: {
            trigger: watermark,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-scroll-float]").forEach((el) => {
        const shift = Number(el.dataset.scrollFloat) || -12;
        gsap.to(el, {
          y: shift,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
      updateProgress();
    }, 120);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener("scroll", updateProgress);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-1 bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full origin-left bg-gradient-to-r from-[#F5B51B] via-[#E36C27] to-[#FFF1D6] transition-transform duration-75"
      />
    </div>
  );
}
