"use client";

import Image from "@/components/ui/StaticImage";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A project's pictures as one frame: clicking the picture (or its button) shows the next one, and the dots jump to a given one.
 * All pictures are in the page; the shown one fades in. With reduced motion the change is instant.
 */
export function ProjectGallery({ images, name }: { images: { src: string; width: number; height: number }[]; name: string }) {
  const [i, setI] = useState(0);
  const next = () => setI((n) => (n + 1) % images.length);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e4eef7]">
        {images.map((im, k) => (
          <Image
            key={im.src}
            src={im.src}
            alt={k === i ? `${name}, picture ${k + 1} of ${images.length}` : ""}
            aria-hidden={k !== i}
            fill
            sizes="(min-width: 1024px) 26rem, 94vw"
            priority={k === 0}
            className={cn("object-cover object-center transition-opacity duration-500 motion-reduce:transition-none", k === i ? "opacity-100" : "opacity-0")}
          />
        ))}
        <button
          type="button"
          onClick={next}
          aria-label={`Show the next picture of ${name} (${i + 1} of ${images.length})`}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sky-300"
        />
        <span aria-hidden className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-navy-950/70 px-2.5 py-0.5 text-xs font-semibold text-white">
          {i + 1} / {images.length}
        </span>
      </div>
      <ul className="mt-3 flex justify-center gap-1" aria-label="Pictures">
        {images.map((im, k) => (
          <li key={im.src}>
            <button type="button" aria-label={`Show picture ${k + 1} of ${images.length}`} aria-current={k === i ? "true" : undefined} onClick={() => setI(k)} className="flex size-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-blue">
              <span aria-hidden className={cn("h-2.5 rounded-full transition-all motion-reduce:transition-none", k === i ? "w-6 bg-blue-700" : "w-2.5 bg-blue-700/30")} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
