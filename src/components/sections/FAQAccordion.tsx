import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { Reveal } from "../ui/Img";

type Item = { q: string; a: string };

export function FAQAccordion({ items, defaultOpen = 0 }: { items: Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="divide-y divide-navy/12 border-y border-navy/12">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={item.q} delay={Math.min(i * 45, 250)}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors"
              >
                <span
                  className={`font-display text-[0.95rem] font-bold leading-snug transition-colors md:text-[1.0125rem] ${
                    isOpen ? "text-burnt" : "text-navy group-hover:text-burnt"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? "border-burnt bg-burnt text-white" : "border-navy/20 text-navy group-hover:border-navy/40"
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="size-3.5" strokeWidth={2.6} /> : <Plus className="size-3.5" strokeWidth={2.6} />}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              hidden={!isOpen}
              className="pb-5 pr-10"
            >
              <p className="text-[0.875rem] leading-[1.8] text-navy/65">{item.a}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
