import Image from "next/image";
import { TypePicker } from "@/components/TypePicker";
import { about, contact, experience, stack, work } from "@/content/site";

const label = "mb-4 text-sm text-white/45";
const link = "underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white";

export default function HomePage() {
  return (
    <>
      {/* Opening screen: the name first, the illustration beside it. */}
      <section className="relative h-svh min-h-[560px] overflow-hidden">
        <div className="relative z-10 px-[6vw] pt-[9svh]">
          <h1 className="name">
            <span className="n1">Orhys</span>
            <span className="n2">Brown<span className="caret" aria-hidden="true" /></span>
          </h1>
          <p className="mt-6 text-white/60 md:text-lg">{about.role} · {about.place}</p>
        </div>
        <Image
          src="/illustration/pose-0.webp"
          alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
          width={512}
          height={1100}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1024px) 45vw, 30vw"
          className="absolute bottom-0 z-20 h-[52svh] w-auto [@media(max-height:640px)_and_(max-width:1023px)]:h-[46svh] max-lg:left-1/2 max-lg:-translate-x-1/2 lg:right-[7vw] lg:h-[84svh]"
        />
      </section>

      <main className="mx-auto w-full max-w-[640px] px-6 pt-20 pb-32">
        <p className="text-xl leading-relaxed text-white/85">{about.intro}</p>

        <section className="mt-16" aria-labelledby="work">
          <h2 id="work" className={label}>Work</h2>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {work.map((w) => (
              <li key={w.name} className="py-4">
                <p className="flex items-baseline justify-between gap-4">
                  {w.url ? (
                    <a href={w.url} target="_blank" rel="noopener noreferrer" className={`font-medium ${link}`}>
                      {w.name}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="font-medium">{w.name}</span>
                  )}
                  <span className="shrink-0 text-sm text-white/45">{w.status}</span>
                </p>
                <p className="mt-1 text-white/60">{w.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="experience">
          <h2 id="experience" className={label}>Experience</h2>
          <ul className="space-y-3">
            {experience.map((e) => (
              <li key={e.year} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4">
                <span className="text-white/45 tabular-nums">{e.year}</span>
                <span>{e.title}<span className="text-white/60"> · {e.org}</span></span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="stack">
          <h2 id="stack" className={label}>Stack</h2>
          <p className="text-white/85">{stack.join(", ")}</p>
        </section>

        <section className="mt-16" aria-labelledby="contact">
          <h2 id="contact" className={label}>Contact</h2>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
            {contact.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={link}>
                {l.label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <a href={contact.resume.href} download={contact.resume.download} className={link}>Résumé (PDF)</a>
          </p>
        </section>

        <footer className="mt-20 text-sm text-white/35">© 2026 {about.name}</footer>
      </main>

      <TypePicker />
    </>
  );
}
