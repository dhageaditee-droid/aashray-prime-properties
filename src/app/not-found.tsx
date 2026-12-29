import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-canvas flex items-center justify-center px-5 py-28">
      <div className="max-w-lg text-center space-y-5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze-dark">
          404 · Not Found
        </div>
        <h1 className="font-display font-bold text-5xl tracking-[-0.04em] text-ink">
          Page not found.
        </h1>
        <p className="text-sm text-graphite leading-relaxed">
          The page or property you are looking for may have moved or been updated.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 bg-ivory border border-stone text-ink px-6 py-3 rounded-full text-xs font-medium hover:border-ink transition-colors"
          >
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
