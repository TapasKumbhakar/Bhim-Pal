"use client";

import { useInView } from "@/hooks/useInView";
import { exhibitions } from "@/data/works";

export default function Exhibitions() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="exhibitions" className="bg-ivory py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <span className="section-rule mb-8 inline-block" />
          <p className="text-[10px] tracking-[0.3em] text-terracotta mb-4">EXHIBITIONS</p>
          <h2
            className={`font-display text-charcoal leading-none mb-20 transition-all duration-1000 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 300,
            }}
          >
            Works &amp; Commissions
          </h2>
        </div>

        <div className="space-y-0">
          {exhibitions.map((e, i) => (
            <div
              key={i}
              className="border-t border-ivory-dark py-10 grid md:grid-cols-12 gap-6 transition-all duration-1000"
              style={{
                transitionDelay: `${i * 150}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(16px)",
              }}
            >
              <div className="md:col-span-2">
                <span
                  className="font-display text-terracotta"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: 300,
                  }}
                >
                  {e.year}
                </span>
                {e.current && (
                  <span className="block text-[9px] tracking-[0.2em] text-terracotta mt-1">
                    RECENT
                  </span>
                )}
              </div>
              <div className="md:col-span-10">
                <h3
                  className="font-display text-charcoal text-2xl mb-2"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
                >
                  {e.title}
                </h3>
                <p className="text-[10px] tracking-[0.15em] text-stone mb-4">
                  {e.venue} · {e.location}
                </p>
                <p
                  className="text-sm text-stone leading-relaxed"
                  style={{ fontWeight: 300 }}
                >
                  {e.desc}
                </p>
              </div>
            </div>
          ))}
          <div className="border-t border-ivory-dark" />
        </div>
      </div>
    </section>
  );
}
