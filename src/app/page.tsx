import Image from "next/image";
import type { CSSProperties } from "react";
import { Parallax } from "@/components/Parallax";
import { about } from "@/content/site";

// The figure, centred, in front of a giant outlined "ORHYS". Parallax moves the
// two layers in opposite directions with the mouse, a finger or phone tilt.
// (The handwritten greeting is kept in public/handwriting/ for later.)
export default function HomePage() {
  return (
    <main className="grid min-h-svh overflow-hidden">
      <h1 className="sr-only">{about.name}</h1>
      <Parallax className="parallax-scene">
        <span aria-hidden="true" className="parallax-name fade-in">
          ORHYS
        </span>
        <div className="fade-up parallax-stage" style={{ "--d": "0.1s" } as CSSProperties}>
          <div className="parallax-figure">
            <Image
              src="/illustration/pose-0.webp"
              alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
              width={512}
              height={1100}
              loading="eager"
              fetchPriority="high"
              sizes="300px"
              className="h-[var(--fh)] w-auto"
            />
          </div>
        </div>
      </Parallax>
    </main>
  );
}
