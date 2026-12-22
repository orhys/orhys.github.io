import Image from "next/image";
import { Parallax } from "@/components/Parallax";
import { about } from "@/content/site";

// Just the figure, centred on the page; it leans toward the mouse (Parallax).
// (The handwritten greeting is kept in public/handwriting/ for later.)
export default function HomePage() {
  return (
    <main className="grid min-h-svh place-items-center px-6 py-[6svh]">
      <h1 className="sr-only">{about.name}</h1>
      <div className="fade-up parallax-stage">
        <Parallax>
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
        </Parallax>
      </div>
    </main>
  );
}
