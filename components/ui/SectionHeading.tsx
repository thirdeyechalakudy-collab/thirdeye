import React from "react";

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
      className={`max-w-2xl ${
        isCenter ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-2 sm:mb-2.5 ${
            dark ? "text-[#0CB8F6]" : "text-[#0284C7]"
          }`}
        >
          <span className="w-5 h-px bg-[#0CB8F6]" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight leading-[1.2] ${
          dark ? "text-white" : "text-[#062838]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed ${
            dark ? "text-white/70" : "text-[#475569]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
