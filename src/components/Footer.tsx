export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-charcoal-mid py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 items-start mb-16">
          <div>
            <h3
              className="font-display text-ivory text-3xl mb-2"
              style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}
            >
              Bhim Pal
            </h3>
            <p className="text-[9px] tracking-[0.25em] text-stone">SCULPTOR / ARTIST</p>
          </div>
          <div className="flex flex-col gap-3">
            {["WORKS", "ABOUT", "EXHIBITIONS", "CONTACT"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-[10px] tracking-[0.2em] text-stone hover:text-ivory transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
          <div>
            <p className="text-[9px] tracking-[0.25em] text-stone mb-3">CONTACT</p>
            <a
              href="tel:9002871466"
              className="block text-stone-light text-sm hover:text-terracotta transition-colors"
              style={{ fontWeight: 300 }}
            >
              +91 9002871466
            </a>
            <p className="text-stone text-sm mt-1" style={{ fontWeight: 300 }}>
              West Bengal, India
            </p>
          </div>
        </div>
        <div className="border-t border-charcoal-mid pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] tracking-[0.2em] text-stone">
            © 2026 BHIM PAL. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[9px] tracking-[0.15em] text-stone">BHIMPAL CREATION</p>
        </div>
      </div>
    </footer>
  );
}
