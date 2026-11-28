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
  grad.addColorStop(0.32, "rgba(255, 241, 214, 0.92)");
  grad.addColorStop(0.68, "rgba(245, 181, 27, 0.36)");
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
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(0, 0, 11);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const emberTex = createSoftEmberTexture();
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

    const createLayer = (
      count: number,
      size: number,
      opacity: number,
      zSpread: [number, number]
    ) => {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (rand() - 0.38) * 16;
        positions[i * 3 + 1] = (rand() - 0.5) * 10;
        positions[i * 3 + 2] =
          zSpread[0] + rand() * (zSpread[1] - zSpread[0]);
        const col = palette[i % palette.length];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: emberTex,
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const pts = new THREE.Points(geo, mat);
      rootGroup.add(pts);
      return { geo, mat, pts };
    };

    // Three Z-depth parallax spice ember planes (clean volumetric depth without crossing wireframes)
    const farLayer = createLayer(65, 0.24, 0.55, [-5.5, -2.0]);
    const midLayer = createLayer(55, 0.42, 0.78, [-1.8, 1.8]);
    const nearLayer = createLayer(26, 0.68, 0.65, [2.0, 4.5]);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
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
      const scrollRatio = Math.min(window.scrollY / 700, 1.4);

      // Gentle 3D camera zoom-through depth as the user scrolls down the Hero
      camera.position.z += (11 - scrollRatio * 2.4 - camera.position.z) * 0.08;

      rootGroup.rotation.y += (mouseX * 0.28 + scrollRatio * 0.14 - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (-mouseY * 0.18 - rootGroup.rotation.x) * 0.05;

      farLayer.pts.rotation.y = t * 0.015;
      midLayer.pts.rotation.y = t * 0.032;
      nearLayer.pts.rotation.y = t * 0.052;

      farLayer.pts.position.y = Math.sin(t * 0.35) * 0.12 - scrollRatio * 0.35;
      midLayer.pts.position.y = Math.sin(t * 0.52 + 1.2) * 0.18 - scrollRatio * 0.75;
      nearLayer.pts.position.y = Math.sin(t * 0.7 + 2.4) * 0.25 - scrollRatio * 1.25;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      farLayer.geo.dispose();
      farLayer.mat.dispose();
      midLayer.geo.dispose();
      midLayer.mat.dispose();
      nearLayer.geo.dispose();
      nearLayer.mat.dispose();
      emberTex.dispose();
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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90"
    />
  );
}

export function Hero3DArchRig({ children }: { children: React.ReactNode }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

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
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  return (
    <div
      style={{ perspective: "1300px" }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="w-full"
    >
      <div
        data-hero-arch
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
