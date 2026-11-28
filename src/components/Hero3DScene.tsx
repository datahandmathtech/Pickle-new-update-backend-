"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function createSoftEmberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.35, "rgba(255, 241, 214, 0.85)");
  grad.addColorStop(0.7, "rgba(245, 181, 27, 0.28)");
  grad.addColorStop(1, "rgba(245, 181, 27, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Hero3DSpiceCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 640;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.z = 11;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Warm golden & saffron soft-glow spice dust motes (clean background depth without intersecting wireframes)
    const count = 88;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#F5B51B"),
      new THREE.Color("#E36C27"),
      new THREE.Color("#FFF1D6"),
    ];
    let seed = 1994;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.35) * 14;
      positions[i * 3 + 1] = (rand() - 0.5) * 8.5;
      positions[i * 3 + 2] = (rand() - 0.5) * 5.5;
      const col = palette[i % palette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const emberTex = createSoftEmberTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.32,
      map: emberTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(particleGeo, particleMat);
    group.add(points);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const scrollBoost = Math.min(window.scrollY / 600, 1.2);

      group.rotation.y += (mouseX * 0.22 + scrollBoost * 0.16 - group.rotation.y) * 0.04;
      group.rotation.x += (-mouseY * 0.16 - group.rotation.x) * 0.04;

      points.rotation.y = t * 0.025;
      points.position.y = Math.sin(t * 0.45) * 0.16 - scrollBoost * 0.55;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      particleGeo.dispose();
      emberTex.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85"
    />
  );
}

export function Hero3DArchRig({ children }: { children: React.ReactNode }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [scrollShift, setScrollShift] = useState(0);

  useEffect(() => {
    const isDesktop = () =>
      window.innerWidth >= 1024 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isDesktop()) return;
    const onScroll = () => {
      if (!isDesktop()) {
        setScrollShift(0);
        return;
      }
      setScrollShift(Math.min(window.scrollY * 0.04, 18));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      window.innerWidth < 1024 ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  return (
    <div
      style={{ perspective: "1300px" }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="w-full"
    >
      <div
        style={{
          transform: `translateY(${-scrollShift}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
