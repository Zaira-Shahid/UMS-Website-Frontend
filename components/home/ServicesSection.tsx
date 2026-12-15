import Image from "@/components/ui/StaticImage";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SlantedButton } from "@/components/ui/Slanted";
import { integratedChips, serviceBullets, serviceCardOrder, sliderLine, sliderTitle } from "@/content/home";

/**
 * H2 Our Services: the core offer (Integrated MEP) as one large dark card, and the five disciplines as cards below it.
 * Plain server-rendered HTML: no script, so nothing here has to hydrate.
 */
export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-sky-50 pb-10 pt-14 lg:pb-14">
      <div className="wrap">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionTitle id="services-title" lead="Our" accent="Services" />
            <p className="mt-2 text-[1.0625rem] text-muted">5 MEP disciplines, delivered as one coordinated scope.</p>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-1.5 self-start font-heading text-[1.0625rem] font-bold text-blue-800 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue md:self-auto md:pb-1"
          >
            View all services
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>

        {/* Core offer */}
        <article className="mt-8 grid overflow-hidden rounded-2xl bg-navy-950 text-white md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative min-h-[11rem] bg-navy-900 md:min-h-[16rem]">
            <Image
              src="/images/services/integrated-mep/hero-hd.jpg"
              alt="Ducts, fire lines and cable trays coordinated in one ceiling void"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <a
              href="https://commons.wikimedia.org/wiki/File:Air_duct.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-1.5 right-2 text-[10px] text-white/70 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)] hover:text-white"
            >
              Photo: Mk2010, CC BY-SA 3.0
            </a>
          </div>
          <div className="flex flex-col items-start justify-center gap-4 p-6 md:p-9">
            <span className="bg-sky-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy-950">Our core offer</span>
            <h3 className="font-heading text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-extrabold leading-tight text-white">{sliderTitle["integrated-mep"]}</h3>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/85">{sliderLine["integrated-mep"]}</p>
            <ul aria-label="Included in Integrated MEP" className="flex flex-wrap gap-2">
              {integratedChips.map((c) => (
                <li key={c} className="border border-white/30 px-3 py-1 text-sm font-medium text-white">
                  {c}
                </li>
              ))}
            </ul>
            <SlantedButton href="/services/integrated-mep" className="mt-1 py-2.5">
              Explore Integrated MEP →
            </SlantedButton>
          </div>
        </article>

        {/* The five disciplines */}
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {serviceCardOrder.map((slug) => (
            <li key={slug} className="flex">
              <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#dce7f1] bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="relative h-[120px] shrink-0 overflow-hidden bg-[#e4eef7] lg:h-[110px] xl:h-[130px]">
                  <Image src={`/images/services/${slug}/card.jpg`} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-xl font-bold leading-tight text-navy">{sliderTitle[slug]}</h3>
                  <p className="mt-2 text-sm leading-snug text-muted">{sliderLine[slug]}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm text-navy marker:text-navy">
                    {serviceBullets[slug].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${slug}`}
                    className="mt-auto inline-flex items-center gap-1 pt-5 font-heading text-[0.9375rem] font-bold text-blue-800 after:absolute after:inset-0 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                  >
                    Explore Service
                    <span className="sr-only"> {sliderTitle[slug]}</span>
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
