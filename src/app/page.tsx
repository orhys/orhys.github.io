import Image from "next/image";
import { about, contact, experience, stack, work } from "@/content/site";

const link = "underline decoration-white/30 underline-offset-[3px] hover:decoration-white";
const muted = "text-white/50";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-[34rem] px-6 pt-[12svh] pb-24">
      <Image
        src="/illustration/pose-0.webp"
        alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
        width={512}
        height={1100}
        loading="eager"
        fetchPriority="high"
        sizes="112px"
        className="h-60 w-auto"
      />

      <h1 className="mt-10 font-semibold">{about.name}</h1>
      <p className={muted}>{about.role}, {about.place}</p>

      <p className="mt-6">{about.statement} {about.body}</p>

      <h2 className={`mt-12 ${muted}`}>Work</h2>
      <ul className="mt-3 space-y-3">
        {work.map((w) => (
          <li key={w.name}>
            {w.url ? (
              <a href={w.url} className={link}>{w.name}</a>
            ) : (
              <span>{w.name}</span>
            )}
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
  );
}
