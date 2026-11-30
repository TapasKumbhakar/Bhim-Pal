import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] overflow-hidden">
      <Image
        src="/images/hero.jpeg"
        alt="Bhim Pal — Elephant Chronicles terracotta panel"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <div className="hero-overlay absolute inset-0" />

      <div className="relative h-full flex flex-col justify-end md:justify-center px-8 md:px-16 lg:px-24 pb-20 md:pb-0">
        <div className="max-w-xl">
          <p className="animate-fade-up text-[10px] tracking-[0.35em] text-stone-light mb-5">
            SCULPTOR / ARTIST
          </p>
          <h1
            className="animate-fade-up animate-delay-200 font-display text-white leading-none mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.5rem, 8vw, 7rem)",
              fontWeight: 300,
            }}
          >
            Bhim Pal
          </h1>
          <p
            className="animate-fade-up animate-delay-400 text-white/70 text-base leading-relaxed mb-10 max-w-sm"
            style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            Shaping earth into story. Terracotta as memory, architecture, and devotion.
          </p>
          <a
            href="#works"
            className="animate-fade-up animate-delay-600 inline-flex items-center gap-3 text-white text-[11px] tracking-[0.25em] group"
          >
            <span>EXPLORE WORKS</span>
            <span className="block w-8 h-px bg-white transition-all duration-500 group-hover:w-14" />
            <span className="text-base">↓</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 opacity-40">
        <span className="text-white text-[9px] tracking-[0.3em] [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <span className="block w-px h-12 bg-white" />
      </div>
    </section>
  );
}
