import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ArtistIntro from "@/components/ArtistIntro";
import SelectedWorks from "@/components/SelectedWorks";
import ArtistStatement from "@/components/ArtistStatement";
import About from "@/components/About";
import Exhibitions from "@/components/Exhibitions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <ArtistIntro />
      <SelectedWorks />
      <ArtistStatement />
      <About />
      <Exhibitions />
      <Contact />
      <Footer />
    </main>
  );
}
