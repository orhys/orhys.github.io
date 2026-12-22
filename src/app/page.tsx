import Image from "next/image";
import { HeroParallax } from "@/components/HeroParallax";
import { PanelTabs } from "@/components/PanelTabs";
import { SwipeHint } from "@/components/SwipeHint";
import { about, work } from "@/content/site";

// The figure, pinned and centred. Scrolling brings up an About overlay that
// slides over it at normal speed while the figure drifts up slowly behind it
// (HeroParallax). The overlay's top edge peeks above the fold; it is one
// navbar (4rem) shorter than the screen, so it stops just below the bar.
// Inside it, About and Selected works sit side by side: swipe or scroll
// sideways, or use the tabs (PanelTabs).
// (The handwritten greeting is kept in public/handwriting/ for later.)
export default function HomePage() {
  return (
    <main>
      <h1 className="sr-only">{about.name}</h1>

      <HeroParallax className="sticky top-0 grid h-svh place-items-center px-6 py-[6svh]">
        <div className="fade-up">
          <div className="hero-figure">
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
        <SwipeHint className="absolute right-6 bottom-[calc(var(--peek)+1.25rem)] text-white/70 sm:right-10" />
      </HeroParallax>

      <section aria-label="About and selected works" className="about-overlay relative min-h-[calc(100svh-4rem)] px-6 pb-24 sm:px-10">
        <div className="mx-auto max-w-xl">
          <PanelTabs
            label="About and selected works"
            panels={[
              {
                id: "about",
                label: "About",
                content: (
                  <>
                    <p className="text-3xl leading-tight font-medium sm:text-4xl">
                      {about.greeting} {about.statement}
                    </p>
                    <p className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg">{about.body}</p>
                    <p className="mt-10 text-sm text-white/50">
                      {about.role} · {about.place}
                    </p>
                  </>
                ),
              },
              {
                id: "work",
                label: "Selected works",
                content: (
                  <ul className="divide-y divide-white/10 border-y border-white/10">
                    {work.map((w) => (
                      <li key={w.name} className="py-5">
                        <div className="flex items-baseline justify-between gap-4">
                          {w.url ? (
                            <a
                              href={w.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-lg font-medium underline-offset-4 hover:underline"
                            >
                              {w.name} <span aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            <span className="text-lg font-medium">{w.name}</span>
                          )}
                          <span className="shrink-0 text-xs text-white/50">{w.status}</span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-white/70">{w.line}</p>
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
