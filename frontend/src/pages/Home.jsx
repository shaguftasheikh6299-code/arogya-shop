import HeroCarousel from "@/components/shop/HeroCarousel";
import { Marquee } from "@/components/shop/Marquee";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { TrustStrip, About } from "@/components/shop/Sections";

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <Marquee />
      <ProductGrid />
      <TrustStrip />
      <About />
    </main>
  );
}
