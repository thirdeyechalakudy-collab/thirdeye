"use client";

import { useEffect, useRef, useState } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  staggerMs?: number;
  animateOnMount?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function SplitText({
  text,
  className = "",
  charClassName = "",
  delay = 0,
  staggerMs = 18,
  animateOnMount = false,
  as: Tag = "span",
}: SplitTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }

    if (animateOnMount) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animateOnMount]);

  const words = text.split(" ");
  const wordOffsets = words.reduce<number[]>((acc, _, idx) => {
    const prev = idx === 0 ? 0 : acc[idx - 1] + words[idx - 1].length;
    acc.push(prev);
    return acc;
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, wIdx) => (
        <span
          key={`${wIdx}-${word}`}
          aria-hidden="true"
          className="inline-flex whitespace-nowrap"
        >
          {word.split("").map((ch, cIdx) => {
            const charDelay = delay + (wordOffsets[wIdx] + cIdx) * staggerMs;
            return (
              <span
                key={`${cIdx}-${ch}`}
                className="inline-block relative overflow-hidden pt-[0.08em] -mt-[0.08em] pb-[0.12em] -mb-[0.12em]"
              >
                <span
                  style={{
                    transitionDelay: `${charDelay}ms`,
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`split-char inline-block transition-transform duration-700 will-change-transform ${
                    shown ? "translate-y-0" : "translate-y-[120%]"
                  } ${charClassName}`}
                >
                  {ch}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
