import Image from "next/image";
import type { CSSProperties } from "react";
import { about } from "@/content/site";

const muted = "text-white/50";
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// The whole page is the hero: the figure in the middle, text set either side of it.
export default function HomePage() {
  return (
    <main className="mx-auto grid min-h-svh max-w-[64rem] content-center items-center gap-8 px-6 py-[6svh] md:grid-cols-[1fr_auto_1fr] md:gap-12">
      <div className="fade-up md:order-2" style={delay(0)}>
        <Image
          src="/illustration/pose-0.webp"
          alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
          width={512}
          height={1100}
          loading="eager"
          fetchPriority="high"
          sizes="300px"
          className="mx-auto h-[min(66svh,640px)] w-auto"
        />
      </div>

      {/* Left of the figure on desktop; last on phones. */}
      <div className="fade-up order-3 md:order-1 md:text-right" style={delay(0.3)}>
        <p className={muted}>{about.role}</p>
        <p className={muted}>{about.place}</p>
      </div>

      {/* Right of the figure: the greeting, then the intro. */}
      <div className="fade-up order-2 md:order-3 md:max-w-[20rem]" style={delay(0.15)}>
        {/* Orhys's own handwriting, traced from a photo (scripts/trace-handwriting.py). */}
        <h1 className="mb-5">
          <Image
            src="/handwriting/hey-im-orhys.svg"
            alt={about.greeting}
            width={1887}
            height={318}
            unoptimized
            loading="eager"
            className="h-11 w-auto md:h-12"
          />
        </h1>
        <p>{about.statement}</p>
        <p className={`mt-3 ${muted}`}>{about.body}</p>
      </div>
    </main>
  );
}
