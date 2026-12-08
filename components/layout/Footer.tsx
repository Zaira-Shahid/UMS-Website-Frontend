import Link from "next/link";
import Image from "@/components/ui/StaticImage";
import { Button } from "@/components/ui/Button";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";
import { footerServiceOrder, serviceLabel } from "@/content/service-labels";
import { quoteHref } from "@/content/navigation";
import { contact, site } from "@/content/site";
import { FooterCTA } from "./FooterCTA";
import { FooterColumn } from "./FooterColumn";
import { LogoMark } from "./Logo";

/** Social icons appear only once a real URL (or, for WhatsApp, a number) is set in content/site.ts. */
const socials = [
  { label: "LinkedIn", href: contact.social.linkedin, Icon: LinkedinIcon },
  { label: "Facebook", href: contact.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: contact.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: contact.social.youtube, Icon: YoutubeIcon },
  { label: "X", href: contact.social.x, Icon: XIcon },
  { label: "TikTok", href: contact.social.tiktok, Icon: TiktokIcon },
  { label: "WhatsApp", href: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : "", Icon: WhatsappIcon },
].filter((s) => !!s.href);

const explore = [
  { label: "About UMS", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

const link = "inline-block py-1 text-base text-white/90 transition-colors hover:text-cyan focus-visible:text-cyan lg:text-[1.0625rem]";
/** From the large breakpoint the columns are separated by a thin cyan line. */
const divider = "lg:border-l-2 lg:border-cyan/80 lg:pl-6 2xl:pl-10";

export function Footer() {
  return (
    <>
      <FooterCTA />
      <footer className="bg-[#04233f] text-white">
        <div className="wrap grid pt-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-7 xl:grid-cols-[1.45fr_0.9fr_1.05fr_1.35fr_0.95fr]">
          {/* Brand */}
          <div className="min-w-0 pb-5 lg:col-span-4 lg:pb-0 xl:col-span-1">
            <Link href="/" aria-label={`${site.name} — ${site.fullName}, home`} className="inline-block rounded-lg bg-white px-3 py-2">
              <LogoMark className="h-11" />
            </Link>
            <p className="mt-2 max-w-[16rem] font-heading text-2xl font-bold leading-tight text-white">{site.fullName}</p>
            <span aria-hidden className="mt-2 block h-1 w-20 rounded-full bg-cyan" />
            {socials.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2" aria-label="Social links">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (opens in a new tab)`}
                      className="flex size-8 items-center justify-center text-white transition-colors hover:text-cyan focus-visible:text-cyan"
                    >
                      <Icon className="size-6" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Image
              src="/images/sections/footer-building.png"
              alt=""
              width={417}
              height={145}
              sizes="15rem"
              className="ml-6 mt-3 h-auto w-full max-w-[15rem] [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_100%)]"
            />
          </div>

          <FooterColumn title="Explore" id="footer-explore" className={divider}>
            <nav aria-label="Explore">
              <ul>
                {explore.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </FooterColumn>

          <FooterColumn title="Services" id="footer-services" className={divider}>
            <nav aria-label="Services">
              <ul>
                {footerServiceOrder.map((slug) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className={link}>
                      {serviceLabel[slug]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </FooterColumn>

          <FooterColumn title="Offices" id="footer-offices" className={divider}>
            <ul className="space-y-4">
              {contact.offices.map((o) => (
                <li key={o.city}>
                  <p className="font-heading text-lg font-bold text-white">{o.city} —</p>
                  {o.address && <p className="mt-0.5 max-w-[19rem] text-[0.9375rem] leading-snug text-white/85">{o.address}</p>}
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Contact Us" id="footer-contact" className={divider}>
            <Link href="/contact" className={link}>
              Office Locations
            </Link>
            <div className="mt-3">
              <Button href={quoteHref()} variant="outline-cyan" size="sm">
                Request a Quote
              </Button>
            </div>
          </FooterColumn>
        </div>

        {/* Bottom bar. The chat button lifts itself above this bar (see components/chat/ChatWidget.tsx). */}
        <div data-footer-bar className="wrap">
          <div className="mt-5 flex flex-col gap-1.5 border-t-2 border-cyan/80 py-4 text-base text-white/90 sm:flex-row sm:items-center sm:justify-between lg:text-[1.0625rem]">
            <p>{site.fullName}</p>
            <Link href="/privacy-policy" className="hover:text-cyan focus-visible:text-cyan">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
