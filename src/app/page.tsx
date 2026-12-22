import Image from "next/image";
import type { CSSProperties } from "react";
import { about } from "@/content/site";

const muted = "text-white/50";
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// The whole page is the hero: the figure centred, the text hanging just under the
// raised elbow (desktop) or straight under the figure (phones and tablets).
export default function HomePage() {
  return (
    <main className="grid min-h-svh place-items-center px-6 py-[6svh]">
      <div className="relative flex flex-col items-center lg:block">
        <div className="fade-up" style={delay(0)}>
          <Image
            src="/illustration/pose-0.webp"
            alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
            width={512}
            height={1100}
            loading="eager"
            fetchPriority="high"
            sizes="300px"
            className="h-[min(66svh,640px)] w-auto"
          />
        </div>

        {/* Under the elbow: in the figure's box, the elbow sits about 34% down and the
            torso's right edge about 62% across, so the text starts at 70% / 36%. */}
        <div
          className="fade-up mt-5 w-[min(22rem,calc(100vw-3rem))] lg:absolute lg:top-[36%] lg:left-[70%] lg:mt-0 lg:w-[20rem]"
          style={delay(0.15)}
        >
          {/* Orhys's own handwriting, traced from a photo (scripts/trace-handwriting.py). */}
          <h1 className="mb-4">
            <Image
              src="/handwriting/hey-im-orhys.svg"
              alt={about.greeting}
              width={1887}
              height={318}
              unoptimized
              loading="eager"
              className="h-11 w-auto lg:h-12"
            />
          </h1>
          <p>{about.statement}</p>
          <p className={`mt-3 ${muted}`}>{about.body}</p>
          <p className={`mt-4 ${muted}`}>{about.role} · {about.place}</p>
        </div>
      </div>
    </main>
  );
}
