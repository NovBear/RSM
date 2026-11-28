import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outlineLight";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 font-semibold tracking-tight transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-burnt text-white shadow-[0_10px_30px_-12px_rgba(217,119,54,0.7)] hover:bg-burnt-dark hover:shadow-[0_16px_40px_-14px_rgba(217,119,54,0.85)] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-navy text-ivory hover:bg-slate-blue hover:-translate-y-0.5 active:translate-y-0 shadow-[0_10px_30px_-16px_rgba(20,35,49,0.6)]",
  ghost:
    "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory",
  light: "bg-white text-navy hover:bg-ivory hover:-translate-y-0.5 active:translate-y-0 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.5)]",
  outlineLight:
    "border border-white/35 text-white backdrop-blur-[2px] hover:bg-white hover:text-navy hover:border-white",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2.5 text-[0.8rem] rounded-sm",
  md: "px-6 py-3.5 text-[0.875rem] rounded-sm",
  lg: "px-7 py-4 text-[0.9375rem] md:px-8 md:py-[1.15rem] rounded-sm",
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  arrowIcon?: ReactNode;
}

const Inner = ({ children, withArrow, arrowIcon }: Pick<CommonProps, "children" | "withArrow" | "arrowIcon">) => (
  <>
    <span className="relative">{children}</span>
    {withArrow &&
      (arrowIcon ?? (
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
          aria-hidden="true"
          strokeWidth={2.2}
        />
      ))}
  </>
);

export function ButtonLink({
  to,
  href,
  external,
  variant = "primary",
  size = "md",
  className = "",
  children,
  withArrow,
  arrowIcon,
  onClick,
  ariaLabel,
}: CommonProps & {
  to?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick} aria-label={ariaLabel}>
        <Inner withArrow={withArrow} arrowIcon={arrowIcon}>
          {children}
        </Inner>
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={cls}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <Inner withArrow={withArrow} arrowIcon={arrowIcon}>
        {children}
      </Inner>
    </a>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled,
  loading,
  withArrow,
  onClick,
}: CommonProps & {
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? (
        <>
          <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.25" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span>Sending…</span>
        </>
      ) : (
        <Inner withArrow={withArrow}>{children}</Inner>
      )}
    </button>
  );
}
