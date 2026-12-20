import { motion } from "framer-motion";
import { CATEGORIES } from "@/data/products";
import { useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export const ProductGrid = () => {
  const { products, category, setCategory, search, bestOnly, setBestOnly } = useStore();
  const q = search.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (!bestOnly || p.bestSeller) &&
      (!q || `${p.name} ${p.category} ${p.tag}`.toLowerCase().includes(q))
  );
  return (
    <section id="shop" data-testid="shop-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 scroll-mt-28">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#D97706]">{bestOnly ? "Most Loved" : "The Apothecary"}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1B4332]">
            {bestOnly ? "Best Sellers" : category === "All" ? "Shop all remedies" : category}
          </h2>
        </div>
        <p className="text-sm text-[#4B5563] max-w-sm">Small-batch formulations from our Nagpur pharmacy. Every product is made fresh and tested before dispatch.</p>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2 mb-10" data-lenis-prevent-wheel>
        {CATEGORIES.map((c) => {
          const on = category === c && !bestOnly;
          return (
            <button
              key={c}
              data-testid={`category-pill-${c.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => { setCategory(c); setBestOnly(false); }}
              className={`relative shrink-0 h-10 px-5 rounded-full text-sm font-semibold border transition-colors ${on ? "text-[#FAF8F5] border-[#1B4332]" : "text-[#1F2937] border-[#E7DFD5] bg-white hover:border-[#1B4332]"}`}
            >
              {on && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-[#1B4332]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{c}</span>
            </button>
          );
        })}
      </div>
      {list.length ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6" data-testid="product-grid">
          {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      ) : (
        <p data-testid="no-products" className="py-20 text-center text-[#4B5563]">No products match your search.</p>
      )}
    </section>
  );
};
