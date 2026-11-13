import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Promotions } from "@/components/promotions";
import { MenuHighlights } from "@/components/menu-highlights";
import { Testimonials } from "@/components/testimonials";
import { Location } from "@/components/location";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Promotions />
        <MenuHighlights />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </>
  );
}
