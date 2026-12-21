import Image from "next/image";
import { HeroFigure } from "@/components/HeroFigure";
import { Intro, ReplayIntro } from "@/components/Intro";
import { career, contact, hero, projects, stack } from "@/content/site";

const wrap = "mx-auto w-full max-w-[1240px] px-[max(5vw,16px)]";
const pill =
  "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink px-5 font-medium transition-colors hover:bg-ink hover:text-paper";

export default function HomePage() {
  return (
    <>
      <Intro />

      <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
        <nav aria-label="Main" className={`${wrap} flex min-h-16 flex-wrap items-center gap-x-6 gap-y-1 py-2`}>
          <a href="#top" className="mr-auto text-lg font-bold">Orhys Brown</a>
          <ul className="flex items-center gap-5 font-medium max-sm:hidden">
            <li><a className="hover:underline underline-offset-4" href="#work">Work</a></li>
            <li><a className="hover:underline underline-offset-4" href="#line">Path</a></li>
            <li><a className="hover:underline underline-offset-4" href="#contact">Contact</a></li>
          </ul>
          <ReplayIntro className={`${pill} min-h-10 text-sm`} />
        </nav>
      </header>

      <main id="top">
        <section aria-labelledby="hero-title" className={`${wrap} grid items-center gap-6 pt-6 pb-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:py-10`}>
          <div className="max-lg:order-2">
            <p className="mb-5 flex items-center gap-3 font-medium">
              <span className="size-3 rounded-full bg-signal ring-2 ring-ink" aria-hidden="true" />
              {hero.kicker} · Software Engineer, Frontend
            </p>
            <h1 id="hero-title" className="text-[clamp(36px,5.2vw,64px)] leading-[1.04] font-bold tracking-[-0.02em] text-balance">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-mute">{hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className={`${pill} bg-ink text-paper hover:bg-transparent hover:text-ink`}>See the work</a>
              <a href={contact.resume.href} download={contact.resume.download} className={pill}>Résumé (PDF)</a>
            </div>
          </div>
          <HeroFigure alt="Illustration of Orhys Brown in a black crewneck, sitting cross-legged with a laptop" />
        </section>

        <section aria-labelledby="stack-title" className="bg-signal text-[#111]">
          <div className={`${wrap} py-10 md:py-12`}>
            <h2 id="stack-title" className="text-2xl font-bold">Stack</h2>
            <ul className="mt-6 flex flex-wrap gap-x-0 gap-y-5 border-t-[3px] border-[#111] pt-0">
              {stack.map((s) => (
                <li key={s} className="relative -mt-[9px] mr-8 flex flex-col items-start gap-2 text-lg font-medium">
                  <span className="size-4 rounded-full border-[3px] border-[#111] bg-[#f1ede3]" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className={`${wrap} py-16 md:py-24`}>
          <h2 id="work-title" className="text-[clamp(32px,4.4vw,48px)] leading-[1.05] font-bold">Selected work</h2>
          <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.slug} className="flex flex-col">
                <div className="overflow-hidden rounded-xl border border-rule bg-[#fff] shadow-[0_18px_40px_-28px_rgba(0,0,0,.45)]">
                  <Image src={p.image} alt={p.imageAlt} width={1440} height={900} sizes="(max-width: 768px) 92vw, 600px" className="h-auto w-full" />
                </div>
                <p className="mt-5 text-sm font-medium text-mute">{p.label}</p>
                <h3 className="mt-1 text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 max-w-[60ch]">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-ink/[0.07] px-3 py-1 text-sm">{t}</li>
                  ))}
                </ul>
                {p.links.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-4">
                    {p.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="min-h-11 content-center font-medium underline decoration-signal decoration-[3px] underline-offset-4 hover:decoration-ink">
                        {l.label} →<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="line" aria-labelledby="line-title" className="border-t border-rule">
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 id="line-title" className="text-[clamp(32px,4.4vw,48px)] leading-[1.05] font-bold">The line so far</h2>
            <ol className="mt-10">
              {career.map((c) => (
                <li key={c.year} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-x-6 gap-y-1 border-b border-rule py-6 sm:grid-cols-[6rem_minmax(0,1fr)_auto]">
                  <span className="text-2xl font-bold tabular-nums">{c.year}</span>
                  <span>
                    <span className="block text-xl font-medium">{c.role}</span>
                    <span className="text-mute">{c.where}</span>
                  </span>
                  <span
                    className={`col-start-2 w-fit rounded-full px-3 py-1 text-sm font-medium sm:col-start-3 ${
                      c.status === "boarding" ? "bg-signal text-[#111]" : "border border-rule text-mute"
                    }`}
                  >
                    {c.status === "boarding" ? "Now boarding" : c.status === "arrived" ? "Arrived" : "Departed"}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[#111] text-[#f1ede3]">
        <div className={`${wrap} py-16 md:py-24`}>
          <h2 className="text-[clamp(32px,4.4vw,48px)] leading-[1.05] font-bold">Get in touch</h2>
          <a href={`mailto:${contact.email}`} className="mt-8 inline-block text-[clamp(28px,5vw,56px)] font-bold underline decoration-signal decoration-4 underline-offset-8 hover:text-signal">
            {contact.email}
          </a>
          <ul className="mt-10 flex flex-wrap gap-3">
            {contact.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border-2 border-[#f1ede3] px-5 font-medium hover:bg-[#f1ede3] hover:text-[#111]">
                  {l.label} →<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href={contact.resume.href} download={contact.resume.download} className="inline-flex min-h-11 items-center rounded-full bg-signal px-5 font-medium text-[#111] hover:bg-[#f1ede3]">
                Résumé (PDF)
              </a>
            </li>
          </ul>
          <p className="mt-16 flex flex-col gap-1 border-t border-white/15 pt-5 text-sm text-[#b9b3a4] sm:flex-row sm:justify-between">
            <span>© 2026 Orhys Brown · Brooklyn, NY</span>
            <span>Illustrations generated from my photos</span>
          </p>
        </div>
      </footer>
    </>
  );
}
