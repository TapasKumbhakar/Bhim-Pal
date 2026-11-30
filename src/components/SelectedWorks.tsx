"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { works } from "@/data/works";

function WorkCard({
  work,
  className,
  tall,
  delay,
  fullWide,
}: {
  work: (typeof works)[0];
  className?: string;
  tall: boolean;
  delay: number;
  fullWide?: boolean;
}) {
  const { ref, visible } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`artwork-card group relative overflow-hidden cursor-pointer ${className} transition-all duration-1000`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
      }}
    >
      <div
        className="overflow-hidden relative"
        style={{ aspectRatio: fullWide ? "16/7" : tall ? "3/4" : "4/3" }}
      >
        <Image
          src={work.img}
          alt={work.title}
          fill
          className="object-cover artwork-img"
          sizes={fullWide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
        />
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/65 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
        <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <p className="text-[11px] tracking-[0.2em] text-terracotta mb-2">
            {work.year} · {work.material}
          </p>
          <h3
            className="font-display text-white text-2xl md:text-3xl mb-3"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            {work.title}
          </h3>
          <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-white/70">
            VIEW WORK <span>→</span>
          </span>
        </div>
      </div>

      {/* Static metadata below */}
      <div className="pt-4 pb-2">
        <p
          className="font-display text-ivory text-lg"
          style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
        >
          {work.title}
        </p>
        <p className="text-[10px] tracking-[0.15em] text-stone-light mt-1">
          {work.year} · {work.material}
        </p>
      </div>
    </div>
  );
}

export default function SelectedWorks() {
  const { ref, visible } = useInView(0.05);

  return (
    <section id="works" className="bg-charcoal py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`mb-20 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="section-rule mb-8 inline-block" />
          <p className="text-[10px] tracking-[0.3em] text-terracotta mb-4">PORTFOLIO</p>
          <h2
            className="font-display text-ivory leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              fontWeight: 300,
            }}
          >
            Selected Works
          </h2>
        </div>

        {/* Editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {/* Large landscape — spans 7 cols */}
          <WorkCard work={works[0]} className="md:col-span-7" tall={false} delay={0} />

          {/* Tall portrait — spans 5 cols */}
          <WorkCard work={works[1]} className="md:col-span-5" tall={true} delay={150} />

          {/* Full width */}
          <WorkCard
            work={works[2]}
            className="md:col-span-12"
            tall={false}
            delay={0}
            fullWide
          />

          {/* Portrait */}
          <WorkCard work={works[3]} className="md:col-span-5" tall={true} delay={0} />

          {/* Landscape */}
          <WorkCard work={works[4]} className="md:col-span-7" tall={false} delay={150} />
        </div>
      </div>
    </section>
  );
}
