"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 text-left group"
              aria-expanded={isOpen}
            >
              <span className="font-display font-semibold text-base sm:text-lg text-ink group-hover:text-bronze-dark transition-colors tracking-[-0.015em]">
                {item.question}
              </span>
              <span className="w-8 h-8 rounded-full border border-stone flex items-center justify-center shrink-0 text-ink group-hover:border-ink transition-colors">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm text-graphite leading-relaxed pr-10">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
