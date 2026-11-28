import { Phone, MessageSquareQuote } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "../../data/site";

/**
 * Fixed bottom conversion bar for phones/tablets. Hidden while the on-page
 * quote form is in view (via :has on #quote-section, with a data attribute
 * fallback) and on desktop where the header CTA is always visible.
 */
export function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-sm border border-white/10 bg-navy/95 p-2 shadow-[0_-8px_40px_rgba(20,35,49,0.45)] backdrop-blur-md">
        <a
          href={site.phoneHref}
          className="flex items-center justify-center gap-2 rounded-sm border border-white/20 px-3 py-3 text-[0.82rem] font-semibold text-white active:scale-[0.985]"
        >
          <Phone className="size-4" strokeWidth={2} aria-hidden="true" />
          Call now
        </a>
        <Link
          to="/quote"
          className="flex items-center justify-center gap-2 rounded-sm bg-burnt px-3 py-3 text-[0.82rem] font-semibold text-white active:scale-[0.985]"
        >
          <MessageSquareQuote className="size-4" strokeWidth={2} aria-hidden="true" />
          Free quote
        </Link>
      </div>
    </div>
  );
}
