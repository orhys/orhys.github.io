import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Clock } from "@/components/Clock";
import { CopyEmail } from "@/components/CopyEmail";
import { WorkList } from "@/components/WorkList";
import { about, contact, experience, stack, work } from "@/content/site";

const NAME = about.name.split("");

function Label({ n, id, children }: { n: string; id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="label">
      <span className="text-white/30">({n})</span> {children}
    </h2>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section id="top" className="relative flex h-svh min-h-[620px] flex-col items-center overflow-hidden px-5 text-center">
        <header className="flex w-full items-center justify-between py-5 md:px-3">
          <a href="#top" aria-label="Orhys Brown, top of page" className="grid size-11 place-items-center rounded-full border border-white/35 font-serif text-lg italic transition-colors hover:bg-white hover:text-black">
            OB
          </a>
          <nav aria-label="Sections" className="label flex items-center gap-6">
            <span className="max-sm:hidden">Brooklyn <Clock /></span>
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </header>

        <h1 className="mt-[7svh] font-serif text-[min(17vw,11rem)] leading-[0.9] tracking-[-0.02em] lg:text-[min(12vw,12rem)]">
          <span className="sr-only">{about.name}</span>
          <span aria-hidden="true">
            {NAME.map((c, i) => (
              <span key={i} className="char" style={{ "--i": i } as CSSProperties}>{c === " " ? "\u00a0" : c}</span>
            ))}
          </span>
        </h1>
        <p className="label rise mt-4" style={{ "--d": "0.55s" } as CSSProperties}>{about.role} · {about.place}</p>

        <div className="mt-6 flex min-h-0 w-full flex-1 justify-center">
          <div className="hero-figure rise relative h-full" style={{ "--d": "0.35s" } as CSSProperties}>
            <Image
              src="/illustration/pose-0.webp"
              alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
              width={512}
              height={1100}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 768px) 50vw, 360px"
              className="h-full w-auto"
              draggable={false}
            />
            <span aria-hidden="true" className="bubble">Hi, I’m Orhys.</span>
          </div>
        </div>

        <a href="#about" aria-label="Scroll to about" className="badge absolute right-5 bottom-6 size-24 max-sm:hidden md:right-8 md:bottom-8 md:size-28">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="badge-ring size-full">
            <defs>
              <path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-white/70 font-mono text-[8.4px] uppercase">
              <textPath href="#ring" textLength="236" lengthAdjust="spacing">Portfolio · 2026 · Scroll down ·</textPath>
            </text>
          </svg>
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-xl">↓</span>
        </a>
      </section>

      <main className="mx-auto max-w-[1240px] px-5 md:px-8">
        {/* ---------- About ---------- */}
        <section id="about" aria-labelledby="about-h" className="reveal grid gap-8 border-t border-white/15 py-24 md:grid-cols-[1fr_3fr] md:py-36">
          <Label n="01" id="about-h">About</Label>
          <div>
            <p className="font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.08] text-balance">{about.statement}</p>
            <p className="mt-8 max-w-[52ch] leading-relaxed text-white/60 md:text-lg">{about.body}</p>
          </div>
        </section>

        {/* ---------- Work ---------- */}
        <section id="work" aria-labelledby="work-h" className="py-24 md:py-36">
          <div className="mb-10 flex items-baseline justify-between">
            <Label n="02" id="work-h">Selected work</Label>
            <span className="label">{String(work.length).padStart(2, "0")}</span>
          </div>
          <WorkList items={work} />
        </section>

        {/* ---------- Experience ---------- */}
        <section aria-labelledby="exp-h" className="reveal grid gap-8 border-t border-white/15 py-24 md:grid-cols-[1fr_3fr] md:py-36">
          <Label n="03" id="exp-h">Experience</Label>
          <ul>
            {experience.map((e) => (
              <li key={e.year} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-white/15 py-5 first:pt-0 md:grid-cols-[6rem_minmax(0,1fr)_auto]">
                <span className="label pt-2">{e.year}</span>
                <span className="font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight">{e.title}</span>
                <span className="text-white/55 max-md:col-start-2 md:pt-2 md:text-right">{e.org}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Toolkit ---------- */}
        <section aria-labelledby="stack-h" className="reveal grid gap-8 border-t border-white/15 py-24 md:grid-cols-[1fr_3fr] md:py-36">
          <Label n="04" id="stack-h">Toolkit</Label>
          <p className="font-serif text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.15] text-white/85">
            {stack.map((s, i) => (
              <span key={s}>{s}{i < stack.length - 1 && <span className="text-white/30"> / </span>}</span>
            ))}
          </p>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" aria-labelledby="contact-h" className="border-t border-white/15 pt-24 pb-16 md:pt-36">
          <Label n="05" id="contact-h">Contact</Label>
          <p className="mt-10 font-serif text-[clamp(1.75rem,3vw,2.5rem)] text-white/55 italic">Say hello.</p>
          <a href={`mailto:${contact.email}`} className="email mt-2 inline-block font-serif text-[clamp(3rem,11vw,10rem)] leading-[0.95] tracking-[-0.02em]">
            {contact.email}
          </a>
          <div className="label mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <CopyEmail email={contact.email} className="label underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white" />
            {contact.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {l.label} ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <a href={contact.resume.href} download={contact.resume.download} className="hover:text-white">Résumé ↓</a>
          </div>
        </section>
      </main>

      <footer className="label mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-t border-white/15 px-5 py-6 md:px-8">
        <span>© 2026 {about.name}</span>
        <span>{about.place} · <Clock /></span>
        <a href="#top" className="hover:text-white">Back to top ↑</a>
      </footer>
    </>
  );
}
