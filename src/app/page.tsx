import Image from "next/image";
import type { CSSProperties } from "react";
import { Parallax } from "@/components/Parallax";
import { about } from "@/content/site";

// The figure, centred, in front of a big solid "ORHYS". The page is tall and the
// scene is pinned while it scrolls: the figure rises while the name sinks, so
// the layers separate (depth); a fade to black covers the bottom of the
// scene, so the figure rises out of it. The mouse, a finger or phone tilt also move the
// two layers in opposite directions.
// (The handwritten greeting is kept in public/handwriting/ for later.)
export default function HomePage() {
  return (
    <main className="h-[200svh] overflow-x-clip">
      <h1 className="sr-only">{about.name}</h1>
      <Parallax className="parallax-scene sticky top-0 h-svh">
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
        <div aria-hidden="true" className="scene-fade" />
      </Parallax>
    </main>
  );
}
