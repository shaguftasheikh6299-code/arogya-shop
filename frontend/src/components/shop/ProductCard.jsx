import { motion } from "framer-motion";
import { Star, Plus } from "lucide-react";
import { toast } from "sonner";
import { useStore, inr } from "@/lib/store";

export const pctOff = (p) => (p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0);

export const ProductCard = ({ p, i }) => {
  const { addToCart, setActiveProduct } = useStore();
  const off = pctOff(p);
  const out = Number(p.stock) <= 0;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`product-card-${p.id}`}
      className="group flex flex-col"
    >
      <button onClick={() => setActiveProduct(p)} data-testid={`product-open-${p.id}`} className="relative aspect-[4/5] rounded-[22px] overflow-hidden bg-[#F4EFEA] text-left">
        <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]" />
        {off > 0 && (
          <span className="absolute top-3 left-3 bg-[#D97706] text-white text-[11px] font-bold px-2.5 py-1 rounded-full" data-testid={`product-off-${p.id}`}>{off}% OFF</span>
        )}
        {p.bestSeller && <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-[#1B4332] text-[11px] font-bold px-2.5 py-1 rounded-full">Best Seller</span>}
        <span className="absolute bottom-3 left-3 bg-[#1B4332]/85 backdrop-blur text-[#FAF8F5] text-[11px] font-semibold px-2.5 py-1 rounded-full">{p.tag}</span>
      </button>
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-center gap-1 text-xs text-[#4B5563]">
          <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
          <b className="text-[#1F2937]">{p.rating}</b> <span>({Number(p.reviews).toLocaleString("en-IN")} reviews)</span>
        </div>
        <h3 className="mt-1.5 font-semibold text-[15px] sm:text-base leading-snug text-[#1F2937] line-clamp-2">{p.name}</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#1B4332]" data-testid={`product-price-${p.id}`}>{inr(p.price)}</span>
          {off > 0 && <s className="text-sm text-[#6B7280]">{inr(p.mrp)}</s>}
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          disabled={out}
          data-testid={`add-to-cart-${p.id}`}
          onClick={() => { addToCart(p.id); toast.success(`${p.name} added to cart`); }}
          className="mt-3 h-11 rounded-full bg-[#1B4332] text-[#FAF8F5] text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-[#D97706] transition-colors disabled:bg-stone-300 disabled:text-stone-600"
        >
          {out ? "Out of Stock" : <><Plus className="w-4 h-4" /> Add to Cart</>}
        </motion.button>
      </div>
    </motion.article>
  );
};
