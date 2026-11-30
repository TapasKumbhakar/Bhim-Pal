import type { Metadata } from "next";
// @ts-ignore Next.js processes global CSS imports at build time.
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhim Pal — Sculptor / Artist",
  description:
    "Bhim Pal is a terracotta sculptor based in West Bengal, working at the intersection of ancient craft and contemporary scale.",
  keywords: ["terracotta", "sculptor", "artist", "West Bengal", "India", "Bhim Pal"],
  openGraph: {
    title: "Bhim Pal — Sculptor / Artist",
    description:
      "Shaping earth into story. Terracotta as memory, architecture, and devotion.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-ivory text-charcoal">{children}</body>
    </html>
  );
}
