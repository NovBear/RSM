import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Accessible before/after comparison slider.
 * Drag it, tap anywhere on the image, or focus the handle and use ← / →.
 */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
  caption,
  className = "",
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  caption?: string;
  className?: string;
}) {
  const [pos, setPos] = useState(52);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setTrackWidth(entry.contentRect.width));
    ro.observe(el);
    setTrackWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, pct)));
  }, []);

  return (
    <figure className={className}>
      <div
        ref={trackRef}
        className="group relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden bg-navy"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* AFTER (base layer) */}
        <img
          src={after}
          alt={afterAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          draggable={false}
        />
        {/* BEFORE (clipped to the left of the handle) */}
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img
            src={before}
            alt={beforeAlt}
            loading="lazy"
            decoding="async"
            className="absolute inset-y-0 left-0 h-full max-w-none object-cover"
            style={{ width: trackWidth ? `${trackWidth}px` : "100%" }}
            draggable={false}
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-navy/75 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-burnt/90 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          After
        </span>

        <div className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90" style={{ left: `${pos}%` }}>
          <button
            type="button"
            role="slider"
            aria-label="Before and after comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% before`}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center gap-0.5 rounded-full border border-white/70 bg-white text-navy shadow-lg transition-transform hover:scale-105 focus-visible:scale-105"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                setPos((p) => Math.max(2, p - 4));
              }
              if (e.key === "ArrowRight") {
                e.preventDefault();
                setPos((p) => Math.min(98, p + 4));
              }
              if (e.key === "Home") setPos(2);
              if (e.key === "End") setPos(98);
            }}
          >
            <ChevronLeft className="size-3.5" strokeWidth={3} aria-hidden="true" />
            <ChevronRight className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-[0.72rem] leading-relaxed text-navy/45">{caption}</figcaption>}
    </figure>
  );
}
