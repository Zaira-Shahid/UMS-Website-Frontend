import { cn } from "@/lib/utils";
import Image from "@/components/ui/StaticImage";
import { verifiedClients } from "@/content/clients";
import { ClientsCentreIsland } from "./islands";

/**
 * H5 Clients & Project Partners (mockup 05). A looping row of white logo cards that pauses on hover or focus. Renders
 * nothing until at least one client is verified in `content/clients.ts`. With reduced motion the row does not move
 * and can be scrolled by hand.
 */
export function Clients() {
  if (verifiedClients.length === 0) return null;
  const loop = verifiedClients.length >= 4;
  const items = loop ? [...verifiedClients, ...verifiedClients] : verifiedClients;
  return (
    <section aria-labelledby="clients-title" className="bg-[#f2f7fb] py-10 lg:py-12">
      <div className="wrap text-center">
        <h2 id="clients-title" className="text-[clamp(1.75rem,1rem+2.4vw,3rem)] font-extrabold text-navy">
          Clients &amp; <span className="text-blue-600">Project Partners</span>
        </h2>
        <span aria-hidden className="mx-auto mt-3 block h-[3px] w-full max-w-[34rem] bg-cyan" />
      </div>
      <div id="clients-row" className="group/row mt-6 overflow-x-auto [&::-webkit-scrollbar]:hidden">
        <ul
          className={cn(
            "flex w-max py-3 pl-5",
            loop ? "animate-[clients-scroll_40s_linear_infinite] group-hover/row:[animation-play-state:paused] group-focus-within/row:[animation-play-state:paused] motion-reduce:animate-none" : "mx-auto",
          )}
        >
          {items.map((c, i) => (
            <li
              key={`${c.name}-${i}`}
              aria-hidden={i >= verifiedClients.length ? true : undefined}
              className="mr-4 flex w-56 shrink-0 flex-col items-center gap-1.5 rounded-card border-2 border-transparent bg-white px-2 py-3 shadow-card transition-[border-color,scale] duration-300 hover:border-cyan data-[center=true]:scale-[1.05] data-[center=true]:border-cyan motion-reduce:transition-none sm:w-64"
            >
              {/* The logo fills about 70% of the card; the name under it carries the text, so the picture is decorative. */}
              <span className="flex h-[5.5rem] w-[72%] items-center justify-center">
                <Image src={c.logo} alt="" width={220} height={90} className="size-full object-contain" />
              </span>
              <span className="text-center text-[0.8125rem] font-semibold leading-tight text-navy">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
      {loop && <ClientsCentreIsland rowId="clients-row" />}
    </section>
  );
}
