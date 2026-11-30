"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

function AboutBlock({
  label,
  content,
  delay,
  visible,
}: {
  label: string;
  content: React.ReactNode;
  delay: number;
  visible: boolean;
}) {
  return (
    <div
      className="transition-all duration-1000"
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
      }}
    >
      <p className="text-[10px] tracking-[0.25em] text-terracotta mb-6">{label}</p>
      <div
        className="text-stone-light leading-relaxed text-sm"
        style={{ fontWeight: 300 }}
      >
        {typeof content === "string" ? <p>{content}</p> : content}
      </div>
    </div>
  );
}

export default function About() {
  const { ref, visible } = useInView(0.1);

  return (
    <section id="about" className="bg-charcoal-mid py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <span className="section-rule mb-8 inline-block" />
          <p className="text-[10px] tracking-[0.3em] text-terracotta mb-4">BIOGRAPHY</p>
          <h2
            className={`font-display text-ivory leading-none mb-20 transition-all duration-1000 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 300,
            }}
          >
            The Artist
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-16 md:gap-12">
          <AboutBlock
            label="ARTISTIC PRACTICE"
            delay={0}
            visible={visible}
            content="Bhim Pal's practice centres on terracotta — the ancient fired earth that has formed the visual vocabulary of South Asian architecture and sculpture for millennia. He works with hand-rolled clay, carving each tile individually before assembly into larger compositions. The result is an art that is simultaneously ancient in its material and contemporary in its ambition."
          />
          <AboutBlock
            label="MATERIALS & TECHNIQUES"
            delay={200}
            visible={visible}
            content="Working exclusively with locally sourced clay, Bhim Pal fires his tiles in traditional kilns to achieve the characteristic warm sienna tones that define his work. His technique combines free-hand relief carving with a modular tile grammar, allowing individual panels to form seamlessly into architectural-scale installations."
          />
          <AboutBlock
            label="CONTACT & COMMISSIONS"
            delay={400}
            visible={visible}
            content={
              <>
                <span className="block">Bhimpal Creation</span>
                <span className="block mt-2">
                  <a
                    href="tel:9002871466"
                    className="text-terracotta hover:text-ivory transition-colors"
                  >
                    +91 9002871466
                  </a>
                </span>
                <span className="block mt-2 text-stone-light">West Bengal, India</span>
              </>
            }
          />
        </div>

        {/* Large installation image */}
        <div
          className={`mt-24 overflow-hidden transition-all duration-[1200ms] delay-[500ms] ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          <div className="relative w-full" style={{ maxHeight: "60vh" }}>
            <Image
              src="/images/living-room.png"
              alt="Bhim Pal terracotta panel installed"
              width={1920}
              height={1080}
              className="w-full object-cover artwork-img"
              style={{ maxHeight: "60vh", objectPosition: "center 30%" }}
              sizes="100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
