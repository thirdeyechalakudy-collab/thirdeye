"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoShowcase() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const handleReady = () => setVideoReady(true);

    if (videoEl.readyState >= 2) {
      const id = requestAnimationFrame(handleReady);
      videoEl.play().catch(() => {});
      return () => cancelAnimationFrame(id);
    }

    videoEl.play().catch(() => {});
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;

    const updateParallax = () => {
      const wrap = wrapRef.current;
      const layer = parallaxRef.current;
      if (!wrap || !layer) return;

      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      const shiftY = clamped * -14;
      layer.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(1.05)`;
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <section id="showcase" className="py-6 sm:py-10 lg:py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={wrapRef}
          className="relative w-full  max-h-[540px] rounded-xl overflow-hidden bg-[#041B27]"
        >
          {!videoReady && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#062838] animate-pulse"
            />
          )}

          <div
            ref={parallaxRef}
            className="w-full h-full will-change-transform"
            style={{ transform: "translate3d(0, 0, 0) scale(1.05)" }}
          >
            <video
              ref={videoRef}
              src="/video/4.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onPlaying={() => setVideoReady(true)}
              className={`w-full h-full object-contain transition-opacity duration-300 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
