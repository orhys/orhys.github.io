import Image from "next/image";

export default function HomePage() {
  return (
    <main className="grid min-h-svh place-items-center p-6">
      <Image
        src="/illustration/pose-0.webp"
        alt="Illustration of Orhys Brown in a black crewneck, walking and waving"
        width={423}
        height={1000}
        loading="eager"
        fetchPriority="high"
        sizes="(max-height: 700px) 260px, 360px"
        className="h-[min(80svh,860px)] w-auto"
      />
    </main>
  );
}
