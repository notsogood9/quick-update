"use client";

import React, { useEffect, useRef, useState } from "react";
import type { WebGLRenderer, Scene, PerspectiveCamera } from 'three';
// three.js is dynamically imported client-side inside the component to avoid SSR issues

function useInView(threshold: number = 0.2) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            ob.disconnect();
          }
        });
      },
      { threshold }
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function FeatureCard({ title, desc, icon, delay = 0 }: { title: string; desc: string; icon: React.ReactNode; delay?: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group rounded-2xl border border-emerald-100 bg-white/80 backdrop-blur-sm p-6 shadow-lg overflow-hidden transition-transform duration-300 will-change-transform"
      style={{ transform: hovered ? "translateY(-4px)" : "translateY(0)" }}
    >
      <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-emerald-200/40 blur-2xl group-hover:bg-emerald-300/40 transition-colors" />
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white flex items-center justify-center shadow-md">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-gray-600 text-sm mt-1">{desc}</p>
        </div>
      </div>
      <div
        className="absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent opacity-60"
        style={{ transitionDelay: `${delay}ms` }}
      />
    </div>
  );
}

export default function Spotlight() {
  const { ref, inView } = useInView(0.25);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let mounted = true;
    let animId: number;
    (async () => {
      const three: typeof import('three') = await import('three');
      if (!mounted || !canvasRef.current) return;

      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;

      const renderer: WebGLRenderer = new three.WebGLRenderer({ canvas: canvasRef.current, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);

      const scene: Scene = new three.Scene();
      const camera: PerspectiveCamera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 6);

      const group = new three.Group();
      scene.add(group);

      const material = new three.MeshStandardMaterial({ color: 0x10b981, metalness: 0.3, roughness: 0.25 });
      const wire = new three.MeshBasicMaterial({ color: 0x059669, wireframe: true, transparent: true, opacity: 0.35 });

      const geo1 = new three.IcosahedronGeometry(1.2, 1);
      const mesh1 = new three.Mesh(geo1, material);
      const wire1 = new three.Mesh(geo1, wire);
      group.add(mesh1);
      group.add(wire1);

      const geo2 = new three.TorusKnotGeometry(0.75, 0.24, 120, 16);
      const mesh2 = new three.Mesh(geo2, material.clone());
      mesh2.position.set(2, -0.5, -0.5);
      group.add(mesh2);

      // Cartridge: a simple stylized printer cartridge (body + nozzle + ring)
      const cartridgeGroup = new three.Group();
      const bodyMat = new three.MeshStandardMaterial({ color: 0x083344, metalness: 0.2, roughness: 0.6 });
      const accentMat = new three.MeshStandardMaterial({ color: 0x22c55e, metalness: 0.3, roughness: 0.3 });

      const body = new three.Mesh(new three.BoxGeometry(1.8, 0.8, 0.7), bodyMat);
      body.position.set(-2, 0.2, 0);
      body.castShadow = false;
      cartridgeGroup.add(body);

      const nozzle = new three.Mesh(new three.CylinderGeometry(0.12, 0.12, 0.6, 24), accentMat);
      nozzle.rotation.z = Math.PI / 2;
      nozzle.position.set(-2.9, 0.2, 0);
      cartridgeGroup.add(nozzle);

      const ring = new three.Mesh(new three.TorusGeometry(0.17, 0.035, 12, 24), accentMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(-3.2, 0.2, 0);
      cartridgeGroup.add(ring);

      // subtle bevel illusion using wireframe overlay
      const bodyWire = new three.Mesh(new three.BoxGeometry(1.8, 0.8, 0.7), new three.MeshBasicMaterial({ color: 0x10b981, wireframe: true, transparent: true, opacity: 0.15 }));
      bodyWire.position.copy(body.position);
      cartridgeGroup.add(bodyWire);

      group.add(cartridgeGroup);

      const light1 = new three.DirectionalLight(0xffffff, 0.9);
      light1.position.set(2, 3, 4);
      scene.add(light1);
      const light2 = new three.PointLight(0x22c55e, 1.2, 10);
      light2.position.set(-2, -1, 2);
      scene.add(light2);

      const onResize = () => {
        if (!canvasRef.current) return;
        const w = canvasRef.current.clientWidth;
        const h = canvasRef.current.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      const clock = new three.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        group.rotation.x = 0.3 + Math.sin(t * 0.3) * 0.1;
        group.rotation.y = t * 0.4;
        mesh2.rotation.x = t * 0.6;
        mesh2.rotation.y = t * 0.8;
        // Cartridge gentle bob
        cartridgeGroup.position.y = 0.15 * Math.sin(t * 1.1);
        cartridgeGroup.rotation.y = -0.4 + Math.sin(t * 0.6) * 0.2;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        window.removeEventListener('resize', onResize);
      };
    })();

    return () => {
      mounted = false;
      if (animId) cancelAnimationFrame(animId);
      // renderer, scene, camera will be GC'd
    };
  }, []);
  return (
    <section ref={ref} className="relative py-20">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-green-200/40 blur-3xl animate-pulse" />
        <div className="absolute top-10 -right-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl animate-pulse" style={{ animationDelay: "250ms" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading block */}
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
          <span className="inline-block text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-100">Why teams choose Ashmiti</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Enterprise-grade, human-focused</h2>
          <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Beautifully simple experiences, engineered for reliability and scale.</p>
        </div>

        {/* Showcase panel */}
        <div className={`relative rounded-3xl border border-emerald-100 bg-gradient-to-b from-white to-emerald-50 p-6 sm:p-8 shadow-xl transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {/* Glow lines */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-emerald-300 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-emerald-300 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left content */}
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-emerald-700 font-medium mb-3">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Operational excellence</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-tight">Zero-downtime mindset. Predictable outcomes.</h3>
              <p className="mt-3 text-gray-600">From device lifecycle to managed print, our systems and people are tuned for continuity. Fewer surprises, faster resolutions, higher confidence.</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FeatureCard
                  title="Proactive SLAs"
                  desc="Issue avoidance and rapid remediation with measurable targets."
                  icon={<svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M12 2l7 4v6c0 5-3.5 9.74-7 10-3.5-.26-7-5-7-10V6l7-4z"/></svg>}
                  delay={0}
                />
                <FeatureCard
                  title="Secure by default"
                  desc="Hardened configurations and least-privilege practices across the stack."
                  icon={<svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M12 2l8 4v6c0 4.97-3.05 9.16-8 10-4.95-.84-8-5.03-8-10V6l8-4zm0 7a3 3 0 100 6 3 3 0 000-6z"/></svg>}
                  delay={80}
                />
                <FeatureCard
                  title="Scale when needed"
                  desc="Elastic capacity and nationwide field support on demand."
                  icon={<svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M4 4h16v4H4zM4 10h10v4H4zM4 16h16v4H4z"/></svg>}
                  delay={160}
                />
                <FeatureCard
                  title="Transparent reporting"
                  desc="Dashboards and audits that keep stakeholders aligned."
                  icon={<svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M3 13h4v8H3zM10 3h4v18h-4zM17 8h4v13h-4z"/></svg>}
                  delay={240}
                />
              </div>
            </div>

            {/* Right visuals */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 h-28 w-28 rounded-full bg-green-300/40 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-emerald-300/40 blur-2xl" />
              <div className={`relative aspect-[4/3] rounded-2xl border border-emerald-100 bg-gradient-to-b from-white to-emerald-50 shadow-xl overflow-hidden transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
                <div className="relative p-4 sm:p-6">
                  <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-emerald-100 rounded-full px-3 py-1 text-xs text-emerald-800 shadow-sm">
                    Live visual
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Zero touch setup",
                  "Real-time alerts",
                  "Nationwide SLAs",
                  "Cost visibility",
                ].map((t, i) => (
                  <span key={t} className={`px-3 py-1 rounded-full text-xs font-medium border bg-white text-emerald-800 border-emerald-200 shadow-sm transition-all ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} style={{ transitionDelay: `${i * 90}ms` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


