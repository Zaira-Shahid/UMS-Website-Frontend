import Link from "next/link";
import { ArrowRight } from "@/components/ui/lucide";
import { OfficeCard } from "@/components/about/OfficeCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CenterTitle } from "@/components/ui/CenterTitle";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProjectBand } from "@/components/ui/ProjectBand";
import { ServiceCard } from "@/components/ui/Card";
import { moreAbout, whatWeDo, whoWeAre } from "@/content/about";
import { services } from "@/content/services";
import { contact } from "@/content/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About UMS",
  description: "About UMS — Ultimate Mechanical Solutions: a comprehensive MEP service provider with offices in Islamabad and Lahore.",
  path: "/about",
});

/** The five disciplines; Integrated MEP is the combined offering of these, not a sixth. */
const disciplines = services.filter((s) => s.slug !== "integrated-mep");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About UMS", path: "/about" }])} />
      <PageBanner title="About UMS" intro="MEP specialist for complex buildings." crumbs={[{ label: "Home", href: "/" }, { label: "About UMS" }]} titleId="about-title" image={{ src: "/images/services/integrated-mep/hero-hd.jpg", width: 1600, height: 400 }}>
        <Button href="/projects" size="lg">
          Explore Projects
        </Button>
      </PageBanner>

      <section aria-labelledby="who-title" className="bg-white py-12 md:py-16">
        <div className="wrap">
          <CenterTitle id="who-title" lead="Who We Are" />
          <p className="mx-auto mt-6 max-w-4xl text-center text-lg leading-relaxed text-navy md:text-xl">
            {whoWeAre}
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {contact.offices.map((o) => (
              <li key={o.city}>
                <OfficeCard office={o} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="do-title" className="bg-[#f2f7fb] py-12 md:py-16">
        <div className="wrap">
          <CenterTitle id="do-title" lead="What We" accent="Do" />
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-navy">{whatWeDo}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {disciplines.map((s) => (
              <li key={s.slug}>
                <ServiceCard slug={s.slug} label={s.name} className="h-full lg:flex-col lg:justify-center lg:text-center" />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center">
            <Link href="/services/integrated-mep" className="inline-flex items-center gap-2 font-heading text-lg font-bold text-blue-700 hover:text-navy">
              See the Integrated MEP package
              <ArrowRight aria-hidden className="size-5" />
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="explore-title" className="bg-white py-12 md:py-16">
        <div className="wrap">
          <CenterTitle id="explore-title" lead="More About" accent="UMS" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {moreAbout.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  className="group flex h-full items-start justify-between gap-4 rounded-card border border-blue/70 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:border-blue motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span>
                    <span className="block font-heading text-xl font-bold text-navy">{e.title}</span>
                    <span className="mt-2 block text-base leading-relaxed text-navy">{e.text}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-6 shrink-0 text-blue-700 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectBand />
    </>
  );
}
