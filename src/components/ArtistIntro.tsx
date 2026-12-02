"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

export default function ArtistIntro() {
  const { ref, visible } = useInView();

  return (
    <section id="about-intro" className="bg-ivory py-28 md:py-40">
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24 items-start"
      >
        {/* Portrait */}
        <div
          className={`relative overflow-hidden transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="overflow-hidden relative" style={{ aspectRatio: "3/4" }}>
            <Image
              src="/images/artistImage.jpeg"
              alt="Bhim Pal, sculptor"
              fill
              className="object-cover artwork-img"
              style={{ objectPosition: "center top" }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-32"
            style={{
              background: "linear-gradient(to top, #F4EFE6 0%, transparent 100%)",
            }}
          />
        </div>

        {/* Text */}
        <div
          className={`pt-4 md:pt-16 transition-all duration-1000 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="section-rule mb-8 inline-block" />
          <p className="text-[10px] tracking-[0.3em] text-terracotta mb-4">THE ARTIST</p>
          <h2
            className="font-display text-charcoal leading-none mb-8"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 400,
            }}
          >
            Bhim Pal
          </h2>
          <div className="space-y-5 text-stone leading-relaxed" style={{ fontWeight: 300 }}>
            <p>
              Bhim Pal is a terracotta sculptor based in West Bengal, working at the
              intersection of ancient craft and contemporary scale. His practice is rooted
              in the living terracotta traditions of Bengal — a language of form that has
              adorned temples, courts, and homes for centuries.
            </p>
            <p>
              Working primarily in hand-formed and kiln-fired clay, Bhim Pal creates relief
              panels, architectural columns, and large-format wall installations that
              function both as standalone artworks and as integral elements of
              architectural space.
            </p>
            <p>
              Each work is built from individually crafted tiles — each one a complete
              relief in its own right — assembled into narratives that unfold across metres
              of wall and column, inviting slow, close reading as much as distant
              appreciation.
            </p>
          </div>
          <a
            href="#about"
            className="inline-flex items-center gap-3 mt-10 text-[11px] tracking-[0.2em] text-terracotta group"
          >
            <span>DISCOVER THE ARTIST</span>
            <span className="block w-6 h-px bg-terracotta transition-all duration-300 group-hover:w-12" />
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
