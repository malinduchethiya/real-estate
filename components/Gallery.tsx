"use client";

import { useState } from "react";
import Img from "./Img";
import { X, ChevronDown } from "./icons";

export default function Gallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const large = images[0];
  const thumbs = images.slice(1, 5);
  const extra = Math.max(0, images.length - 5);

  const nav = (dir: number) => {
    if (open === null) return;
    setOpen((open + dir + images.length) % images.length);
  };

  return (
    <>
      <div className="grid h-[440px] grid-cols-2 grid-rows-4 gap-2 overflow-hidden rounded-3xl ring-1 ring-line lg:h-[560px] lg:grid-cols-4 lg:grid-rows-2">
        <button
          onClick={() => setOpen(0)}
          className="group relative col-span-2 row-span-2 overflow-hidden"
          aria-label={`View ${title} photo 1`}
        >
          <Img
            src={large}
            alt={title}
            priority
            className="h-full w-full"
            imgClassName="transition-transform duration-500 group-hover:scale-105"
          />
        </button>
        {thumbs.map((src, i) => (
          <button
            key={i}
            onClick={() => setOpen(i + 1)}
            className="group relative overflow-hidden"
            aria-label={`View ${title} photo ${i + 2}`}
          >
            <Img
              src={src}
              alt={`${title} ${i + 2}`}
              className="h-full w-full"
              imgClassName="transition-transform duration-500 group-hover:scale-105"
            />
            {i === thumbs.length - 1 && extra > 0 && (
              <span className="absolute inset-0 grid place-items-center bg-ink/55 text-2xl font-bold text-white">
                +{extra}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {open !== null && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-4"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nav(-1);
            }}
            className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Previous"
          >
            <ChevronDown className="h-6 w-6 rotate-90" />
          </button>
          <Img
            src={images[open]}
            alt={`${title} ${open + 1}`}
            className="max-h-[80vh] w-auto max-w-[92vw] rounded-2xl"
            imgClassName="object-contain"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              nav(1);
            }}
            className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Next"
          >
            <ChevronDown className="h-6 w-6 -rotate-90" />
          </button>
          <p className="absolute bottom-5 text-sm text-white/80">
            {open + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
