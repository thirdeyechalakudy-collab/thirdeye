"use client";

import Link from "next/link";

interface RollingTextProps {
  text: string;
  className?: string;
}

export function RollingText({ text, className = "" }: RollingTextProps) {
  return (
    <span className={`inline-flex items-center whitespace-pre ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split("").map((ch, idx) => (
        <span
          key={`${idx}-${ch}`}
          aria-hidden="true"
          className="relative inline-block overflow-hidden"
        >
          <span
            style={{
              transitionDelay: `${idx * 14}ms`,
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="inline-block transition-transform duration-300 group-hover:-translate-y-full"
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
          <span
            style={{
              transitionDelay: `${idx * 14}ms`,
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="inline-block absolute left-0 top-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0"
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        </span>
      ))}
    </span>
  );
}

interface RollingLinkProps {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
}

export default function RollingLink({
  href,
  label,
  className = "",
  onClick,
}: RollingLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center ${className}`}
    >
      <RollingText text={label} />
    </Link>
  );
}
