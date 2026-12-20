import { Hero } from "@/components/shop/Hero";
import { Marquee } from "@/components/shop/Marquee";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { TrustStrip, About } from "@/components/shop/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <ProductGrid />
      <TrustStrip />
      <About />
    </main>
  );
}
