"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale, X, ArrowRight } from "lucide-react";
import { useCompare } from "@/components/CompareContext";

export function CompareBar() {
  const pathname = usePathname();
  const { items, removeFromCompare, clearCompare } = useCompare();
  if (pathname.startsWith("/admin") || items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-4xl bg-canvas/95 backdrop-blur-md text-ink border border-stone rounded-full shadow-[0_16px_48px_rgba(28,27,25,0.14)] px-4 py-2.5 sm:px-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 overflow-x-auto">
          <div className="flex items-center gap-1.5 text-bronze-dark text-xs font-semibold shrink-0">
            <Scale className="w-4 h-4" />
            <span>{items.length}/4</span>
          </div>
          <div className="flex items-center gap-1.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-1.5 bg-ivory border border-stone px-3 py-1 rounded-full text-xs shrink-0 max-w-[150px]"
              >
                <span className="truncate">{item.title}</span>
                <button
                  type="button"
                  onClick={() => removeFromCompare(item.id)}
                  className="text-stone-dark hover:text-ink"
                  aria-label={`Remove ${item.title}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-stone-dark hover:text-ink px-2 hidden sm:inline"
          >
            Clear
          </button>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 bg-ink text-canvas px-4 py-2 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
          >
            <span>Compare</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
