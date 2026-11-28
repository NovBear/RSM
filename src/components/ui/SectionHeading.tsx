import type { ReactNode } from "react";
import { Reveal } from "./Img";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  className = "",
  children,
  as: As = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
  as?: "h1" | "h2" | "h3";
}) {
  const isDark = tone === "dark";
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <p className={`eyebrow ${align === "center" ? "justify-center" : ""} ${isDark ? "text-burnt-light" : "text-burnt"}`}>
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={70}>
        <As
          className={`mt-4 font-[750] text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.06] ${isDark ? "text-white" : "text-navy"}`}
        >
          {title}
        </As>
      </Reveal>
      {intro && (
        <Reveal delay={140}>
          <div
            className={`mt-5 text-[0.9875rem] leading-[1.75] md:text-[1.0625rem] ${
              isDark ? "text-white/70" : "text-navy/70"
            }`}
          >
            {intro}
          </div>
        </Reveal>
      )}
      {children}
    </div>
  );
}
