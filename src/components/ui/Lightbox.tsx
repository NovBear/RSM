import { useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLockBodyScroll } from "../../lib/hooks";

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  category?: string;
}

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const open = index !== null;
  useLockBodyScroll(open);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onNavigate((index + delta + items.length) % items.length);
    },
    [index, items.length, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  if (!open) return null;
  const item = items[index!];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image ${index! + 1} of ${items.length}`}
      className="fixed inset-0 z-[80] flex flex-col bg-navy/96 backdrop-blur-sm anim-fade"
      onClick={onClose}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div className="min-w-0">
          {item.category && (
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-burnt-light">
              {item.category}
            </p>
          )}
          <p className="truncate font-display text-[0.95rem] font-bold text-white">{item.title}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-[0.72rem] tabular-nums text-white/45 sm:block">
            {index! + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex size-10 items-center justify-center rounded-sm border border-white/25 text-white transition-colors hover:bg-white hover:text-navy"
          >
            <X className="size-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-2 md:px-16">
        <button
          type="button"
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          className="absolute left-2 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-navy/60 text-white transition-colors hover:bg-white hover:text-navy md:left-5"
        >
          <ChevronLeft className="size-5" strokeWidth={2.2} aria-hidden="true" />
        </button>

        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="max-h-full max-w-full object-contain anim-fade shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />

        <button
          type="button"
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          className="absolute right-2 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-navy/60 text-white transition-colors hover:bg-white hover:text-navy md:right-5"
        >
          <ChevronRight className="size-5" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      {item.caption && (
        <p className="shrink-0 px-4 pb-6 pt-2 text-center text-[0.78rem] leading-relaxed text-white/60 md:px-16">
          {item.caption}
        </p>
      )}
    </div>
  );
}
