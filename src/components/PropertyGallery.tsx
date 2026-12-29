"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

export function PropertyGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const safeImages = images.length > 0 ? images : ["/images/cat-3bhk.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = () => setActiveIndex((i) => (i - 1 + safeImages.length) % safeImages.length);
  const next = () => setActiveIndex((i) => (i + 1) % safeImages.length);

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="relative aspect-[16/10] bg-midnight overflow-hidden group">
        <img
          src={safeImages[activeIndex]}
          alt={`${title} — Image ${activeIndex + 1}`}
          className="w-full h-full object-cover cursor-pointer"
          onClick={() => setLightboxOpen(true)}
        />
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 bg-midnight/80 text-white border border-white/25 px-3.5 py-2 text-xs uppercase tracking-[0.16em] inline-flex items-center gap-1.5 hover:border-gold hover:text-gold transition-colors"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          View Gallery ({safeImages.length})
        </button>

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-midnight/75 text-white p-2.5 hover:text-gold transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-midnight/75 text-white p-2.5 hover:text-gold transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          {safeImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`aspect-[4/3] overflow-hidden border-2 transition-colors ${
                idx === activeIndex ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[80] bg-midnight/95 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 text-white/80 hover:text-gold p-2"
            aria-label="Close gallery"
          >
            <X className="w-7 h-7" />
          </button>

          {safeImages.length > 1 && (
            <button
              type="button"
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-gold p-3"
              aria-label="Previous"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          <img
            src={safeImages[activeIndex]}
            alt={title}
            className="max-h-[85vh] max-w-[90vw] object-contain"
          />

          {safeImages.length > 1 && (
            <button
              type="button"
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-gold p-3"
              aria-label="Next"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}

          <div className="absolute bottom-5 text-xs uppercase tracking-[0.24em] text-white/70">
            {activeIndex + 1} / {safeImages.length}
          </div>
        </div>
      )}
    </div>
  );
}
