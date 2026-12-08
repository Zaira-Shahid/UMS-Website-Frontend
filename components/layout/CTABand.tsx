import { ArrowRight } from "@/components/ui/lucide";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { quoteHref } from "@/content/navigation";

/** The enquiry card above the footer: a light-blue rounded card with a short bar, heading, one line, a button and a link. */
export function CTABand() {
  return (
    <section aria-labelledby="cta-band-title" className="bg-white py-5 lg:py-6">
      <div className="wrap">
        <div className="flex flex-col gap-5 rounded-2xl bg-[#ddf3fd] px-5 py-6 md:flex-row md:items-center md:justify-between md:gap-8 lg:px-11">
          <div>
            <span aria-hidden className="block h-1.5 w-[5.5rem] bg-blue" />
            <h2 id="cta-band-title" className="mt-4 text-[clamp(1.75rem,1.1rem+2vw,2.75rem)] font-extrabold leading-tight text-navy">
              Let&rsquo;s Discuss Your Project
            </h2>
            <p className="mt-1 text-base text-navy lg:text-xl">Tell us what you&rsquo;re building and we&rsquo;ll help define the right MEP scope.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <Button href={quoteHref()} size="lg" className="px-9 text-lg">
              Request a Quote
              <ArrowRight aria-hidden className="size-5" />
            </Button>
            <Link href="/contact" className="py-2 text-center text-lg font-semibold text-navy hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">
              Contact UMS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
