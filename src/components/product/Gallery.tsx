"use client";

import Image from "next/image";
import { useState } from "react";
import { getImageFilter } from "@/lib/imageFilter";

interface GalleryProps {
  images: string[];
  title: string;
  seed: string;
}

export function Gallery({ images, title, seed }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  // Simulate a richer gallery from a single hero shot so the UI demonstrates
  // real interactive thumbnail switching / zoom behavior.
  const slides = images.length > 0 ? images : ["/images/hero/hero-banner.jpg"];
  const extendedSlides = slides.length < 3 ? [...slides, ...slides, ...slides].slice(0, 3) : slides;

  const zoomLevels = [1, 1.12, 1.24];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        <Image
          key={activeIndex}
          src={extendedSlides[activeIndex]}
          alt={`${title} view ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          style={{
            filter: getImageFilter(seed),
            transform: `scale(${zoomLevels[activeIndex % zoomLevels.length]})`,
          }}
          className="object-cover transition-transform duration-500"
        />
      </div>
      <div className="flex gap-3">
        {extendedSlides.map((src, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
              activeIndex === index
                ? "border-indigo-500"
                : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={src}
              alt={`${title} thumbnail ${index + 1}`}
              fill
              sizes="80px"
              style={{ filter: getImageFilter(seed), transform: `scale(${zoomLevels[index % zoomLevels.length]})` }}
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
