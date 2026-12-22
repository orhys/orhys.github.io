import Image from "next/image";
import type { CSSProperties } from "react";
import { Parallax } from "@/components/Parallax";
import { about } from "@/content/site";

// The figure, centred. The page is tall and the scene is pinned while it
// scrolls; the figure rises a little as you scroll (Parallax writes --sy).
// (The handwritten greeting is kept in public/handwriting/ for later.)
export default function HomePage() {
  return (
    <main className="h-[200svh] overflow-x-clip">
      <h1 className="sr-only">{about.name}</h1>
      <Parallax className="parallax-scene sticky top-0 h-svh">
        <div className="fade-up" style={{ "--d": "0.1s" } as CSSProperties}>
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
