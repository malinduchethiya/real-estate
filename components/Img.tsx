"use client";

import { useState } from "react";

interface ImgProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Lightweight <img> wrapper with a shimmer placeholder while loading and a
 * graceful gradient fallback if the image fails to load. Keeps the layout
 * shape (skeleton) for perceived performance.
 */
export default function Img({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
}: ImgProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-brand-100 via-surface-tint to-line ${className}`}
    >
      {!loaded && !failed && (
        <div className="absolute inset-0 skeleton" aria-hidden />
      )}
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-500/10 to-brand-100">
          <span className="text-xs font-medium text-ink-muted">Image unavailable</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
