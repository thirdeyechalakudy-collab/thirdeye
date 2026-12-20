import SplitText from "./SplitText";

interface SectionHeadingProps {
  title: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3 ${
        isCenter ? "mx-auto justify-center text-center" : "justify-start text-left"
      } ${className}`}
    >
      <span className="w-5 sm:w-8 h-[1.5px] bg-[#0284C7] rounded-full shrink-0" />
      <SplitText
        as="h2"
        text={title}
        staggerMs={16}
        className="font-mono-tech text-[15px] sm:text-base lg:text-lg font-medium uppercase tracking-[0.18em] sm:tracking-[0.26em] lg:tracking-[0.32em] text-[#0284C7]"
      />
    </div>
  );
}
