import { About } from "@/components/site/about";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { GridLines, Nav } from "@/components/site/chrome";
import { Hero } from "@/components/site/hero";
import { Pricing } from "@/components/site/pricing";
import { Services } from "@/components/site/services";
import { Testimonials, FeaturedQuote } from "@/components/site/testimonials";
import { Work } from "@/components/site/work";
import { SmoothScroll } from "@/components/site/smooth-scroll";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-background text-ink">
      <SmoothScroll />
      <GridLines />
      <Nav />
      <main>
        <Hero />
        <Work />
        <FeaturedQuote />
        <Services />
        <About />
        <Pricing />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
