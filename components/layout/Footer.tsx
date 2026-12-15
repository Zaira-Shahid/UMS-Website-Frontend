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

const link = "inline-block py-[3px] text-base text-white/90 transition-colors hover:text-cyan focus-visible:text-cyan";
/** From the large breakpoint the columns are separated by a thin cyan line. */
const divider = "lg:border-l-2 lg:border-cyan/80 lg:pl-6 2xl:pl-10";
const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

/** One office as a column of its own: its address and phone from content/site.ts (a missing value renders nothing). */
function OfficeColumn({ city }: { city: "Islamabad" | "Lahore" }) {
  const o = contact.offices.find((x) => x.city === city);
  if (!o) return null;
  return (
    <FooterColumn title={`${city} Office`} id={`footer-${city.toLowerCase()}`} className={divider}>
      {o.address && <p className="max-w-[19rem] text-[0.9375rem] leading-snug text-white/85">{o.address}</p>}
      {o.phone && (
        <a href={tel(o.phone)} className={`${link} mt-1`}>
          {o.phone}
        </a>
      )}
    </FooterColumn>
  );
}

export function Footer() {
  return (
    <>
      <FooterCTA />
      <footer className="bg-[#04233f] text-white">
        <div className="wrap grid pt-6 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-6 xl:grid-cols-[1.7fr_1fr_1fr_0.9fr]">
          {/* Brand: the logo (larger) with the building drawing beside it, the name, then the social icons */}
          <div className="min-w-0 pb-4 lg:col-span-3 lg:pb-0 xl:col-span-1">
            <div className="flex items-center gap-4">
              <Link href="/" aria-label={`${site.name} — ${site.fullName}, home`} className="logo-shine inline-block shrink-0">
                <LogoMark light className="h-[4.5rem]" />
              </Link>
              <Image
                src="/images/sections/footer-building.png"
                alt=""
                width={417}
                height={145}
                sizes="9rem"
                className="hidden h-auto w-full max-w-[9rem] [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_100%)] sm:block"
              />
            </div>
            <p className="mt-2 font-heading text-xl font-bold leading-tight text-white">{site.fullName}</p>
            <span aria-hidden className="mt-1 block h-[3px] w-14 rounded-full bg-cyan" />
            {socials.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1" aria-label="Social links">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (opens in a new tab)`}
                      className="flex size-10 items-center justify-center text-white transition-colors hover:text-cyan focus-visible:text-cyan"
                    >
                      <Icon className="size-7" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <OfficeColumn city="Islamabad" />
          <OfficeColumn city="Lahore" />

          <FooterColumn title="Contact Us" id="footer-contact" className={divider}>
            <Link href="/contact" className={link}>
              Office Locations
            </Link>
            <div className="mt-2">
              <Button href={quoteHref()} variant="outline-cyan" size="sm" className="h-10 px-4 text-base">
                Request a Quote
              </Button>
            </div>
          </FooterColumn>
        </div>

        {/* Bottom bar. The chat button lifts itself above this bar (see components/chat/ChatWidget.tsx). */}
        <div data-footer-bar className="wrap">
          <div className="mt-4 flex justify-end border-t border-cyan/80 py-3 text-[0.9375rem] text-white/90">
            <Link href="/privacy-policy" className="hover:text-cyan focus-visible:text-cyan">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
