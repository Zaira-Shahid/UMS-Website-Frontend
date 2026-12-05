import Link from "next/link";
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
].filter((s) => !!s.href);

const company = [
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/about/capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

const link = "inline-block py-1 text-[0.9375rem] text-white/85 transition-colors hover:text-cyan focus-visible:text-cyan";
const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

export function Footer() {
  const head = contact.offices.find((o) => o.city === "Islamabad") ?? contact.offices[0];
  const email = contact.email.general || head?.email || "";
  const phone = contact.phone || head?.phone || "";
  const whatsapp = contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : "";
  const directions = head?.mapUrl ?? "";
  const hasContact = !!(email || phone || whatsapp || directions || socials.length);

  return (
    <>
      <FooterCTA />
      {/* Near-black with a cyan top line, so the footer stands apart from the navy enquiry band above it. */}
      <footer className="border-t-4 border-cyan bg-[#010a14] text-white">
        <div className="wrap">
          {/* Top row: who we are, and the quote button */}
          <div className="flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between lg:py-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Link href="/" aria-label={`${site.name} — ${site.fullName}, home`} className="inline-block shrink-0 self-start rounded-lg bg-white px-2 py-1.5">
                <LogoMark className="h-9" />
              </Link>
              <p className="max-w-xl text-[0.9375rem] leading-snug text-white/80">MEP specialist for complex buildings: 5 MEP disciplines, from our offices in Islamabad and Lahore.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="font-heading text-lg font-bold text-white">Have a project in mind?</p>
              <Button href={quoteHref()} variant="outline-cyan" size="sm">
                Request a Quote
              </Button>
            </div>
          </div>

          {/* Columns: accordions on phones and tablets */}
          <div className="grid border-b border-white/15 lg:grid-cols-4 lg:gap-8 lg:border-t lg:py-6">
            <FooterColumn title="Company" id="footer-company">
              <nav aria-label="Company">
                <ul>
                  {company.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={link}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </FooterColumn>

            <FooterColumn title="Services" id="footer-services">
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

            <FooterColumn title="Offices" id="footer-offices">
              <ul className="space-y-3 text-[0.9375rem] text-white/85">
                {contact.offices.map((o) => (
                  <li key={o.city}>
                    <p className="font-semibold text-white">{o.city}</p>
                    {o.address && <p className="leading-snug">{o.address}</p>}
                    {o.phone && (
                      <a href={tel(o.phone)} className="inline-block py-0.5 hover:text-cyan focus-visible:text-cyan">
                        {o.phone}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </FooterColumn>

            {hasContact && (
              <FooterColumn title="Contact" id="footer-contact">
                <ul className="text-[0.9375rem] text-white/85">
                  {email && (
                    <li>
                      <a href={`mailto:${email}`} className={link}>
                        {email}
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <a href={tel(phone)} className={link}>
                        {phone}
                      </a>
                    </li>
                  )}
                  {whatsapp && (
                    <li>
                      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}>
                        <WhatsappIcon className="size-4" />
                        WhatsApp
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  )}
                  {directions && (
                    <li>
                      <a href={directions} target="_blank" rel="noopener noreferrer" className={link}>
                        Get Directions
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  )}
                </ul>
                {socials.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Social links">
                    {socials.map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${label} (opens in a new tab)`}
                          className="flex size-8 items-center justify-center rounded-md border border-cyan text-white transition-colors hover:bg-cyan hover:text-navy-950"
                        >
                          <Icon className="size-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </FooterColumn>
            )}
          </div>
        </div>

        {/* Bottom bar. The chat button lifts itself above this bar (see components/chat/ChatWidget.tsx). */}
        <div data-footer-bar className="bg-black/30">
          <div className="wrap flex flex-col gap-1.5 py-3 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between lg:pr-24">
            <p>
              © {new Date().getFullYear()} {site.fullName}. All rights reserved.
            </p>
            <ul className="flex gap-5">
              <li>
                <Link href="/privacy-policy" className="hover:text-cyan focus-visible:text-cyan">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-cyan focus-visible:text-cyan">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
