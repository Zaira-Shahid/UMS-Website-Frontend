import Image from "@/components/ui/StaticImage";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The official UMS logo (public/brand/ums-logo-official.png, the file used on https://umss.pk): gear, speed lines, "UMS"
 * and "Ultimate Mechanical Solutions", on a transparent background. Never redrawn or stretched: only the height is set,
 * so the aspect ratio holds. The wordmark text is dark, so on a dark background it sits on a white badge (as in the footer).
 */
const SRC = "/brand/ums-logo-official.png";
const WIDTH = 668;
const HEIGHT = 203;
/** The same artwork recoloured for dark backgrounds (the dark gear and lettering turned white), so it needs no white badge. */
const LIGHT_SRC = "/brand/ums-logo-official-light.png";

/** The logo artwork. Pass `decorative` when text next to it already says the name, so it is hidden from assistive technology. */
export function LogoMark({ className, decorative = false, priority = false, light = false }: { className?: string; decorative?: boolean; priority?: boolean; light?: boolean }) {
  return <Image src={light ? LIGHT_SRC : SRC} width={WIDTH} height={HEIGHT} alt={decorative ? "" : site.fullName} priority={priority} sizes="(min-width: 1280px) 290px, 240px" quality={90} className={cn("h-auto w-auto", className)} />;
}

/** The logo as a link to the homepage (header and mobile menu): about 40 to 44px high on phones and 52px on desktop. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label={`${site.fullName}, home`} className={cn("inline-flex shrink-0 items-center", className)}>
      <LogoMark priority className="h-10 min-[380px]:h-11 xl:h-[3.25rem]" />
    </Link>
  );
}
