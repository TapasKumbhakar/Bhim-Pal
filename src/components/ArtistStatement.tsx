"use client";

import { useInView } from "@/hooks/useInView";

export default function ArtistStatement() {
  const { ref, visible } = useInView(0.2);

  return (
    <section className="bg-ivory py-32 md:py-52">
      <div ref={ref} className="max-w-5xl mx-auto px-6 text-center">
        <span
          className={`section-rule mx-auto mb-12 transition-all duration-1000 ${
            visible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
          style={{ transformOrigin: "center", display: "block", width: 48 }}
        />
        <p
          className={`text-[10px] tracking-[0.35em] text-terracotta mb-12 transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          ARTISTIC PHILOSOPHY
        </p>
        <blockquote
          className={`font-display text-charcoal leading-tight transition-all duration-[1200ms] delay-[400ms] ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5.5vw, 4.5rem)",
            fontWeight: 300,
            fontStyle: "italic",
          }}
        >
          &ldquo;Clay remembers every touch.
          <br />
          In each panel I press the story
          <br />
          of what we were, and what we are.&rdquo;
        </blockquote>
        <p
          className={`mt-12 text-[11px] tracking-[0.2em] text-stone transition-all duration-1000 delay-[600ms] ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          — BHIM PAL
        </p>
      </div>
    </section>
  );
}
