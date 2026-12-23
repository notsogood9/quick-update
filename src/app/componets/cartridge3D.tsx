"use client";

import React, { useEffect, useRef, useState } from "react";
import type { WebGLRenderer, Scene, PerspectiveCamera, Group } from 'three';

export default function Cartridge3D() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let mounted = true;
    let renderer: WebGLRenderer | undefined;
    let scene: Scene | undefined;
    let camera: PerspectiveCamera | undefined;
    let animId: number;
    let cartridgeGroup: Group | undefined;
    let three: typeof import('three');
    (async () => {
      three = await import("three");
      if (!mounted || !canvasRef.current || !wrapperRef.current) return;

      const width = wrapperRef.current.clientWidth;
      const height = Math.max(320, Math.min(520, Math.floor(width * 0.45)));

      renderer = new three.WebGLRenderer({ canvas: canvasRef.current, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);

      scene = new three.Scene();
      camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0.6, 6);

      // Lights
      const ambient = new three.AmbientLight(0xffffff, 0.6);
      scene.add(ambient);
      const key = new three.DirectionalLight(0xffffff, 0.9);
      key.position.set(2, 3, 4);
      scene.add(key);
      const fill = new three.PointLight(0x22c55e, 1.0, 12);
      fill.position.set(-3, -1, 2);
      scene.add(fill);

      // Ground gradient plane for subtle backdrop
      const bgGeo = new three.PlaneGeometry(20, 20);
      const bgMat = new three.MeshBasicMaterial({ color: 0xf0fdf4, transparent: true, opacity: 0.6 });
      const bg = new three.Mesh(bgGeo, bgMat);
      bg.position.z = -4;
      scene.add(bg);

      // Cartridge build
      cartridgeGroup = new three.Group();
      const bodyMat = new three.MeshStandardMaterial({ color: 0x083344, metalness: 0.2, roughness: 0.55 });
      const capMat = new three.MeshStandardMaterial({ color: 0x065f46, metalness: 0.35, roughness: 0.35 });
      const accentMat = new three.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5, roughness: 0.25, emissive: 0x0b7a5b, emissiveIntensity: 0.1 });

      const body = new three.Mesh(new three.BoxGeometry(3.2, 1.2, 1.1), bodyMat);
      body.position.set(0, 0.1, 0);
      cartridgeGroup.add(body);

      const ridge1 = new three.Mesh(new three.BoxGeometry(3.0, 0.1, 1.12), accentMat);
      ridge1.position.set(0, 0.5, 0);
      cartridgeGroup.add(ridge1);

      const ridge2 = new three.Mesh(new three.BoxGeometry(3.0, 0.06, 1.12), accentMat);
      ridge2.position.set(0, -0.25, 0);
      cartridgeGroup.add(ridge2);

      const cap = new three.Mesh(new three.CylinderGeometry(0.3, 0.3, 1.4, 28), capMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(-1.95, 0.1, 0);
      cartridgeGroup.add(cap);

      const nozzle = new three.Mesh(new three.CylinderGeometry(0.12, 0.12, 0.7, 24), accentMat);
      nozzle.rotation.z = Math.PI / 2;
      nozzle.position.set(-2.55, 0.1, 0);
      cartridgeGroup.add(nozzle);

      const ring = new three.Mesh(new three.TorusGeometry(0.18, 0.04, 16, 28), accentMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(-2.85, 0.1, 0);
      cartridgeGroup.add(ring);

      const bevelWire = new three.Mesh(new three.BoxGeometry(3.2, 1.2, 1.1), new three.MeshBasicMaterial({ color: 0x34d399, wireframe: true, transparent: true, opacity: 0.15 }));
      cartridgeGroup.add(bevelWire);

      scene.add(cartridgeGroup);
      cartridgeGroup.rotation.set(-0.05, -0.6, 0.03);

      const onResize = () => {
        if (!wrapperRef.current || !renderer || !camera) return;
        const w = wrapperRef.current.clientWidth;
        const h = Math.max(320, Math.min(520, Math.floor(w * 0.45)));
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      // pointer parallax
      let targetRotY = cartridgeGroup.rotation.y;
      let targetRotX = cartridgeGroup.rotation.x;
      const onPointerMove = (e: PointerEvent) => {
        if (!wrapperRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = -0.6 + nx * 0.6;
        targetRotX = -0.05 + ny * 0.3;
      };
      wrapperRef.current.addEventListener("pointermove", onPointerMove);

      const clock = new three.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const bob = Math.sin(t * 1.2) * 0.06;
        if (!hovered && cartridgeGroup) {
          cartridgeGroup.rotation.y += 0.0025;
        }
        // ease towards pointer target
        if (cartridgeGroup) {
          cartridgeGroup.rotation.y += (targetRotY - cartridgeGroup.rotation.y) * 0.04;
          cartridgeGroup.rotation.x += (targetRotX - cartridgeGroup.rotation.x) * 0.04;
          cartridgeGroup.position.y = bob;
        }
        if (scene && camera) renderer?.render(scene, camera);
      };
      animate();

      setReady(true);

      return () => {
        window.removeEventListener("resize", onResize);
        if (wrapperRef.current) {
          wrapperRef.current.removeEventListener("pointermove", onPointerMove);
        }
      };
    })();

    return () => {
      mounted = false;
      if (animId) cancelAnimationFrame(animId);
    };
  }, [hovered]);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-100">3D Visual</span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">Refillable Cartridge – in motion</h2>
          <p className="mt-2 text-gray-600">Interactive, lightweight Three.js model that fits the brand.</p>
        </div>

        <div
          ref={wrapperRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative rounded-3xl border border-emerald-100 bg-gradient-to-b from-white to-emerald-50 p-4 shadow-xl"
        >
          <canvas ref={canvasRef} className="w-full h-[360px] sm:h-[420px]" />
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center text-emerald-700 text-sm">Loading 3D…</div>
          )}
        </div>
      </div>
    </section>
  );
}


