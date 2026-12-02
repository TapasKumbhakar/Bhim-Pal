const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/bhim_pal_creation?evlk=bHduNjVocXd3dTN2",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4" aria-hidden="true">
        <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1DGAMWkM15/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4" aria-hidden="true">
        <path d="M15 3h-3a5 5 0 0 0-5 5v3H4v4h3v6h4v-6h3.5l1-4H11V8a1 1 0 0 1 1-1h3V3Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@bhimpalcreation",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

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
            <div className="flex items-center gap-5 mt-6">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="text-stone hover:text-terracotta transition-colors"
                >
                  {item.icon}
                </a>
              ))}
            </div>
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
