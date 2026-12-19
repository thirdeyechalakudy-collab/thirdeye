import React from "react";
import SplitText from "./SplitText";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-2xl flex flex-col ${
        isCenter ? "mx-auto text-center items-center" : "text-left items-start"
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 font-mono-tech text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] mb-2.5 ${
            dark ? "text-[#0CB8F6]" : "text-[#0284C7]"
          }`}
        >
          <span className="w-5 h-px bg-[#0CB8F6]" />
          <span>{eyebrow}</span>
        </div>
      )}

      <SplitText
        as="h2"
        text={title}
        staggerMs={12}
        className={`text-[26px] sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.15] ${
          isCenter ? "justify-center" : "justify-start"
        } ${dark ? "text-white" : "text-[#062838]"}`}
      />

      {description && (
        <p
          className={`mt-2.5 sm:mt-3.5 text-xs sm:text-sm leading-relaxed ${
            dark ? "text-white/70" : "text-[#475569]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
