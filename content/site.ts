/**
 * Company-wide configuration.
 *
 * CONTACT DETAILS: the two office addresses, the office phone number and the email addresses below are the ones published on
 * the company's own website (https://umss.pk, "Get in Touch"). Hours, a map link, a WhatsApp number and social profiles are
 * still empty because none has been supplied. Fill a value in here and it appears everywhere it is used (footer, contact
 * page, mobile menu, quote page); a field with no value renders nothing. See CONTENT_TO_VERIFY.md.
 */

export interface OfficeConfig {
  city: "Islamabad" | "Lahore";
  /** Street address, one line. */
  address: string;
  phone: string;
  email: string;
  /** A second mailbox for the same office, if it has one. */
  email2?: string;
  /** Opening hours as plain text, e.g. "Mon–Sat, 9:00 AM – 6:00 PM". */
  hours: string;
  /** Link that opens the office in a map app. */
  mapUrl: string;
}

export const contact = {
  offices: [
    {
      city: "Islamabad",
      address: "Office # 1, 1st Floor, Abdullah Plaza, Main Road, Ghouri Garden, Islamabad.",
      phone: "(0333) 1811113",
      email: "info@umss.pk",
      email2: "ums.isb@gmail.com",
      hours: "",
      mapUrl: "",
    },
    {
      city: "Lahore",
      address: "Suite # 7, Second Floor, MI Tower Phase-1, Khyaban-e-Jinnah Road, Nasheman-e-Iqbal Lahore.",
      phone: "(0333) 1811113",
      email: "info@umss.pk",
      hours: "",
      mapUrl: "",
    },
  ] satisfies OfficeConfig[],
  /** Company-wide mailboxes. */
  email: { general: "", tenders: "", careers: "" },
  /** Main phone number, if the company has one that is not an office line. */
  phone: "",
  /** International format. Used for the wa.me link. TEMPORARY: this is the office mobile number published on umss.pk (0333 1811113); confirm it is on WhatsApp (CONTENT_TO_VERIFY.md). */
  whatsapp: "+92 333 1811113",
  /** Full profile URLs. */
  /** TEMPORARY placeholders: each points to the platform's own home page, not to a UMS page. Replace with UMS's real profile URLs (CONTENT_TO_VERIFY.md). */
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    x: "https://x.com/",
    tiktok: "https://www.tiktok.com/",
  },
};

export const site = {
  name: "UMS",
  fullName: "Ultimate Mechanical Solutions",
  domain: "umss.pk",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://umss.pk",
  description:
    "UMS is an MEP specialist for complex buildings: HVAC, fire protection, plumbing, pools and fountains, and electrical (ELV, HT/LT and BMS). Islamabad and Lahore.",
} as const;
