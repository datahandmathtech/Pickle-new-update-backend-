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

    const ambient = new THREE.AmbientLight("#fff1d6", 1.2);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#f5b51b", 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Warm golden & saffron soft-glow spice dust motes (no crude low-poly triangles)
    const count = 90;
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
      // Cluster slightly richer around the right lattice & perimeter so text stays crystal clear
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
      size: 0.34,
      map: emberTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(particleGeo, particleMat);
    group.add(points);

    // 2. Refined metallic brass/gold spice orbital rings around the Hero Barni right side
    const ringGeo = new THREE.TorusGeometry(2.6, 0.018, 12, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: "#F5B51B",
      roughness: 0.25,
      metalness: 0.7,
      transparent: true,
      opacity: 0.32,
    });
    const ringOuter = new THREE.Mesh(ringGeo, ringMat);
    ringOuter.position.set(2.8, 0.1, -2.5);
    ringOuter.rotation.set(0.55, -0.3, 0.2);
    group.add(ringOuter);

    const ringInnerGeo = new THREE.TorusGeometry(1.9, 0.014, 12, 80);
    const ringInner = new THREE.Mesh(ringInnerGeo, ringMat);
    ringInner.position.set(2.8, 0.1, -2.0);
    ringInner.rotation.set(-0.4, 0.45, -0.2);
    group.add(ringInner);

    // Smooth round spice seeds along outer arc
    const seedGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const seedMatGold = new THREE.MeshStandardMaterial({
      color: "#F5B51B",
      roughness: 0.25,
      metalness: 0.35,
    });
    const seedMatOrange = new THREE.MeshStandardMaterial({
      color: "#E36C27",
      roughness: 0.3,
      metalness: 0.2,
    });
    const seedOrbiters: Array<{ mesh: THREE.Mesh; angle: number; radius: number; yOff: number }> = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(seedGeo, i % 2 === 0 ? seedMatGold : seedMatOrange);
      const angle = (i / 8) * Math.PI * 2;
      const radius = 2.6;
      const yOff = Math.sin(angle * 2) * 0.45;
      ringOuter.add(m);
      seedOrbiters.push({ mesh: m, angle, radius, yOff });
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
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

      group.rotation.y += (mouseX * 0.25 + scrollBoost * 0.18 - group.rotation.y) * 0.04;
      group.rotation.x += (-mouseY * 0.18 - group.rotation.x) * 0.04;

      points.rotation.y = t * 0.03;
      points.position.y = Math.sin(t * 0.45) * 0.18 - scrollBoost * 0.65;

      ringOuter.rotation.z = t * 0.12 + scrollBoost * 0.8;
      ringInner.rotation.z = -t * 0.16 - scrollBoost * 0.6;

      seedOrbiters.forEach((s, idx) => {
        const ang = s.angle + t * 0.18;
        s.mesh.position.set(
          Math.cos(ang) * s.radius,
          Math.sin(ang) * s.radius,
          Math.sin(t * 1.2 + idx) * 0.12 + s.yOff * 0.25
        );
      });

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
      ringGeo.dispose();
      ringInnerGeo.dispose();
      ringMat.dispose();
      seedGeo.dispose();
      seedMatGold.dispose();
      seedMatOrange.dispose();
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
      setScrollShift(Math.min(window.scrollY * 0.05, 24));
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
