import Image from "next/image";
import type { CSSProperties } from "react";
import { about, contact, experience, stack, work } from "@/content/site";

const link = "underline decoration-white/30 underline-offset-[3px] hover:decoration-white";
const muted = "text-white/50";
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function HomePage() {
  return (
    <>
      {/* Hero: the figure in the middle, text set either side of it. */}
      <header className="mx-auto grid max-w-[64rem] items-center gap-8 px-6 pt-[10svh] md:grid-cols-[1fr_auto_1fr] md:gap-12">
        <div className="fade-up md:order-2" style={delay(0)}>
          <Image
            src="/illustration/pose-0.webp"
            alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
            width={512}
            height={1100}
            loading="eager"
            fetchPriority="high"
            sizes="220px"
            className="figure mx-auto h-[min(46svh,440px)] w-auto"
          />
        </div>

        <div className="fade-up md:order-1 md:text-right" style={delay(0.15)}>
          <h1 className="text-lg font-semibold">{about.name}</h1>
          <p className={muted}>{about.role}</p>
          <p className={muted}>{about.place}</p>
        </div>

        <div className="fade-up md:order-3 md:max-w-[19rem]" style={delay(0.3)}>
          <p>{about.statement}</p>
          <p className={`mt-3 ${muted}`}>{about.body}</p>
        </div>
      </header>

      <main className="fade-up mx-auto max-w-[34rem] px-6 pt-20 pb-32" style={delay(0.45)}>
        <h2 className={muted}>Work</h2>
        <ul className="mt-3 space-y-3">
          {work.map((w) => (
            <li key={w.name}>
              {w.url ? <a href={w.url} className={link}>{w.name}</a> : <span>{w.name}</span>}
              <span className={muted}> · {w.status}</span>
              <br />
              <span className={muted}>{w.line}</span>
            </li>
          ))}
        </ul>

        <h2 className={`mt-12 ${muted}`}>Experience</h2>
        <ul className="mt-3 space-y-1">
          {experience.map((e) => (
            <li key={e.year} className="flex gap-4">
              <span className={`w-10 shrink-0 tabular-nums ${muted}`}>{e.year}</span>
              <span>{e.title}, {e.org}</span>
            </li>
          ))}
        </ul>

        <h2 className={`mt-12 ${muted}`}>Stack</h2>
        <p className="mt-3">{stack.join(", ")}</p>

        <h2 className={`mt-12 ${muted}`}>Contact</h2>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
          {contact.links.map((l) => (
            <a key={l.url} href={l.url} className={link}>{l.label}</a>
          ))}
          <a href={contact.resume.href} download={contact.resume.download} className={link}>Résumé</a>
        </p>
      </main>
    </>
  );
}
