"use client";

import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Texte affiché si l'image est absente (ex. nom du projet). */
  fallbackLabel?: string;
}

/** Image qui affiche un emplacement propre tant que le fichier n'existe pas dans /public/images. */
export default function SafeImage({ src, alt, className = "", fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400 dark:bg-night dark:text-slate-500 ${className}`}
      >
        <ImageOff className="h-6 w-6" aria-hidden />
        <span className="px-3 text-center text-xs">{fallbackLabel ?? alt}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
