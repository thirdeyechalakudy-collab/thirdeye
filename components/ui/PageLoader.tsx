"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site-config";

export default function PageLoader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isReadyRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let dismissTimer: ReturnType<typeof setTimeout> | null = null;
    let unmountTimer: ReturnType<typeof setTimeout> | null = null;
    const startTime = performance.now();
    let currentProgress = 24;

    const markReady = () => {
      isReadyRef.current = true;
    };

    window.addEventListener("hero-media-ready", markReady);

    if (pathname !== "/") {
      if (document.readyState === "complete") {
        markReady();
      } else {
        window.addEventListener("load", markReady, { once: true });
      }
    }

    const fallbackTimer = setTimeout(
      markReady,
      pathname === "/" ? 420 : 260
    );

    const tick = (now: number) => {
      const elapsed = now - startTime;

      if (!isReadyRef.current) {
        const target = 90 * (1 - Math.exp(-elapsed / 160));
        currentProgress = Math.max(currentProgress, target);
        setProgress(Math.round(currentProgress));
        rafId = requestAnimationFrame(tick);
        return;
      }

      const step = Math.max(8, (100 - currentProgress) * 0.42);
      currentProgress = Math.min(100, currentProgress + step);
      setProgress(Math.round(currentProgress));

      if (currentProgress < 99.5) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        dismissTimer = setTimeout(() => {
          setFadingOut(true);
          unmountTimer = setTimeout(() => {
            setHidden(true);
          }, 300);
        }, 30);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hero-media-ready", markReady);
      window.removeEventListener("load", markReady);
      clearTimeout(fallbackTimer);
      if (dismissTimer) clearTimeout(dismissTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, [pathname]);

  if (hidden) return null;

  return (
    <div
      aria-hidden={fadingOut}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#041B27] text-white transition-all duration-300 ease-out ${
        fadingOut ? "opacity-0 scale-[1.015] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle Architectural Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(12,184,246,0.12)_0%,transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-xs px-6 flex flex-col items-center">
        {/* Optical Ring + Brand Emblem */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <svg
            viewBox="0 0 80 80"
            className="absolute inset-0 w-full h-full animate-[spin_2.4s_linear_infinite]"
          >
            <circle
              cx="40"
              cy="40"
              r="37"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1.5"
            />
            <circle
              cx="40"
              cy="40"
              r="37"
              fill="none"
              stroke="#0CB8F6"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeDasharray="58 180"
            />
          </svg>

          <div className="w-14 h-14 rounded-xl bg-[#062838] p-2 border border-white/15 flex items-center justify-center shadow-lg">
            <img
              src="/logo/logo2.png"
              alt={`${SITE_CONFIG.name} loading`}
              className="w-full h-full object-contain rounded-md"
            />
          </div>
        </div>

        {/* Brand Identity */}
        <div className="mt-5 text-center">
          <p className="font-semibold text-sm sm:text-base tracking-[0.2em] text-white uppercase">
            {SITE_CONFIG.shortName}
          </p>
          <p className="font-mono-tech text-[9px] tracking-[0.26em] text-[#0CB8F6] uppercase mt-1">
            {SITE_CONFIG.subtitle}
          </p>
        </div>

        {/* Determinate Progress Track & Live Percentage */}
        <div className="w-full mt-7 space-y-2">
          <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] uppercase">
            <span className="text-white/55">
              {progress < 100 ? "Loading" : "Ready"}
            </span>
            <span className="text-white font-semibold tabular-nums">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          <div className="relative w-full h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#0CB8F6] to-white transition-[width] duration-100 ease-out shadow-[0_0_12px_rgba(12,184,246,0.75)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
