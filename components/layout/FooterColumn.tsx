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
      <h2 className="m-0 font-heading text-base font-bold leading-tight text-white">
        {/* From the large breakpoint: the heading with its cyan underline bar */}
        <span className="hidden pb-2 lg:block">
          {title}
          <span aria-hidden className="mt-1.5 block h-[3px] w-14 rounded-full bg-cyan" />
        </span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-body`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center justify-between py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan lg:hidden"
        >
          {title}
          <ChevronDown aria-hidden className={cn("size-5 text-cyan transition-transform", open && "rotate-180")} />
        </button>
      </h2>
      <div id={`${id}-body`} className={cn("pb-4 lg:block lg:pb-0", open ? "block" : "hidden")}>
        {children}
      </div>
    </div>
  );
}
