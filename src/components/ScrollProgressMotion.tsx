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

    if (reducedMotion) {
      return () => window.removeEventListener("scroll", updateProgress);
    }

    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    if (isDesktopFinePointer) {
      lenis = new Lenis({
        duration: 1.05,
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

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // 1. Hero crisp above-the-fold choreography
      const heroItems = gsap.utils.toArray<HTMLElement>(".retro-hero-copy > *");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 22,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      const heroArch = document.querySelector(".retro-arch-frame");
      if (heroArch) {
        gsap.from(heroArch, {
          y: 30,
          scale: 0.95,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // 2. Hero continuous scroll-coupled 3D parallax & arch glide (works on all viewports!)
      const heroSection = document.querySelector("[data-hero-section]");
      const heroPhotoStage = document.querySelector("[data-hero-arch-photo]");
      if (heroSection && heroPhotoStage && isDesktopFinePointer) {
        gsap.to(heroPhotoStage, {
          rotateY: -5,
          rotateX: 3,
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      // 3. Inner window parallax inside every food photograph box (continuous 3D depth)
      gsap.utils.toArray<HTMLElement>("[data-parallax-img]").forEach((imgWrap) => {
        gsap.fromTo(
          imgWrap,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: imgWrap.parentElement || imgWrap,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );
      });

      // 4. Scrubbed 3D card perspective unfolds on scroll (locks flat BEFORE reaching center so clicks never miss!)
      gsap.utils.toArray<HTMLElement>("[data-scroll-3d]").forEach((card) => {
        gsap.fromTo(
          card,
          {
            transformPerspective: 1200,
            rotateX: 11,
            y: 38,
            scale: 0.95,
          },
          {
            transformPerspective: 1200,
            rotateX: 0,
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "top 58%",
              scrub: 0.6,
            },
          }
        );
      });

      // 5. Manifesto / statement band 3D zoom-in on scroll
      gsap.utils.toArray<HTMLElement>("[data-scroll-band]").forEach((band) => {
        gsap.fromTo(
          band,
          {
            transformPerspective: 1200,
            scale: 0.94,
            rotateX: 6,
            y: 28,
          },
          {
            transformPerspective: 1200,
            scale: 1,
            rotateX: 0,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: band,
              start: "top 95%",
              end: "top 55%",
              scrub: 0.55,
            },
          }
        );
      });

      // 6. Standard reveal blocks & staggered category tiles
      gsap.utils.toArray<HTMLElement>(".retro-reveal").forEach((el) => {
        gsap.from(el, {
          y: 26,
          scale: 0.98,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 7. Scroll-scrubbed watermark horizontal slide
      const watermark = document.querySelector(".retro-watermark");
      if (watermark) {
        gsap.to(watermark, {
          x: -95,
          ease: "none",
          scrollTrigger: {
            trigger: watermark,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 8. Purely decorative floating stickers (pointer-events-none safe)
      gsap.utils.toArray<HTMLElement>("[data-scroll-float]").forEach((el) => {
        const shift = Number(el.dataset.scrollFloat) || -14;
        const rot = Number(el.dataset.scrollRotate) || 0;
        gsap.to(el, {
          y: shift,
          rotation: rot,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      });
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
      updateProgress();
    }, 140);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener("scroll", updateProgress);
      ctx.revert();
      if (onTick) gsap.ticker.remove(onTick);
      if (lenis) lenis.destroy();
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
