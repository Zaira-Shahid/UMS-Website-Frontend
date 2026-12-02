"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "@/components/ui/lucide";
import { cn } from "@/lib/utils";

/**
 * One footer column. From the large breakpoint it is a plain heading with its content always shown; below that the heading is a
 * button that opens and closes the content (an accordion). The content is in the page's HTML either way.
 */
export function FooterColumn({ title, id, children, className }: { title: string; id: string; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("min-w-0 border-t border-white/15 lg:border-t-0", className)}>
      <h2 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-body`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between py-3.5 text-left font-heading text-lg font-bold leading-tight text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan max-lg:cursor-pointer lg:pointer-events-none lg:cursor-default lg:py-0 lg:pb-3"
        >
          {title}
          <ChevronDown aria-hidden className={cn("size-5 text-cyan transition-transform lg:hidden", open && "rotate-180")} />
        </button>
      </h2>
      <div id={`${id}-body`} className={cn("pb-4 lg:block lg:pb-0", open ? "block" : "hidden")}>
        {children}
      </div>
    </div>
  );
}
