import { useEffect, useState } from "react";
import { Star, Minus, Plus, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useStore, inr } from "@/lib/store";
import { pctOff } from "./ProductCard";

const ICONS = [Leaf, ShieldCheck, Sparkles];

export const ProductModal = () => {
  const { activeProduct: p, setActiveProduct, addToCart, setCartOpen, setCheckoutOpen } = useStore();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  useEffect(() => { setImg(0); setQty(1); }, [p?.id]);
  if (!p) return null;
  const imgs = (p.images?.length ? p.images : [p.image]).filter(Boolean);
  const off = pctOff(p);
  const add = () => { addToCart(p.id, qty); toast.success(`${qty} × ${p.name} added`); };

  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && setActiveProduct(null)}>
      <DialogContent data-testid="product-modal" data-lenis-prevent className="max-w-5xl w-[calc(100vw-1.5rem)] p-0 overflow-y-auto max-h-[92vh] rounded-3xl bg-[#FAF8F5] border-[#E7DFD5]">
        <div className="grid md:grid-cols-2">
          <div className="p-4 md:p-6">
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#F4EFEA]">
              <img src={imgs[img] || p.image} alt={p.name} className="w-full h-full object-cover" data-testid="pdp-main-image" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {imgs.map((s, k) => (
                <button key={s + k} data-testid={`pdp-thumb-${k}`} onClick={() => setImg(k)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-colors ${img === k ? "border-[#1B4332]" : "border-transparent"}`}>
                  <img src={s} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="p-5 md:p-8 md:pl-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#D97706]">{p.category} · {p.tag}</span>
            <DialogTitle className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1B4332]">{p.name}</DialogTitle>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-[#4B5563]">
              <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" /> <b className="text-[#1F2937]">{p.rating}</b> ({p.reviews} reviews)
            </div>
            <DialogDescription className="mt-4 text-sm text-[#4B5563] leading-relaxed">{p.desc}</DialogDescription>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-[#1B4332]" data-testid="pdp-price">{inr(p.price)}</span>
              {off > 0 && <><s className="text-[#6B7280]">MRP {inr(p.mrp)}</s><span className="text-xs font-bold bg-[#FEF3C7] text-[#B45309] px-2 py-1 rounded-full">{off}% OFF</span></>}
            </div>
            <p className="text-xs text-[#6B7280] mt-1">Inclusive of all taxes</p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {(p.benefits || []).slice(0, 3).map((b, k) => {
                const I = ICONS[k % 3];
                return (
                  <div key={b} className="rounded-2xl bg-white border border-[#E7DFD5] p-3 text-center">
                    <I className="w-5 h-5 mx-auto text-[#1B4332]" />
                    <p className="mt-1.5 text-[12px] font-semibold leading-tight">{b}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center h-12 rounded-full border border-[#E7DFD5] bg-white">
                <button data-testid="pdp-qty-minus" onClick={() => setQty(Math.max(1, qty - 1))} className="w-11 h-full flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                <span data-testid="pdp-qty" className="w-8 text-center font-bold">{qty}</span>
                <button data-testid="pdp-qty-plus" onClick={() => setQty(qty + 1)} className="w-11 h-full flex items-center justify-center"><Plus className="w-4 h-4" /></button>
              </div>
              <button data-testid="pdp-add-to-cart" onClick={add} className="flex-1 h-12 rounded-full border-2 border-[#1B4332] text-[#1B4332] font-semibold hover:bg-[#1B4332] hover:text-white transition-colors">Add to Cart</button>
            </div>
            <button data-testid="pdp-buy-now" onClick={() => { addToCart(p.id, qty); setActiveProduct(null); setCartOpen(false); setCheckoutOpen(true); }}
              className="mt-3 w-full h-12 rounded-full bg-[#D97706] text-white font-semibold hover:bg-[#B45309] transition-colors">Buy Now</button>
            <p className="mt-3 flex items-center gap-2 text-xs text-[#4B5563]"><Truck className="w-4 h-4" /> Free shipping above ₹499 · Dispatched from Nagpur in 24 hrs</p>

            <Accordion type="single" collapsible defaultValue="ing" className="mt-6">
              <AccordionItem value="ing">
                <AccordionTrigger data-testid="pdp-ingredients-toggle" className="font-semibold">Key Ayurvedic Ingredients</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-wrap gap-2">
                    {(p.ingredients || []).map((x) => <span key={x} className="px-3 py-1.5 rounded-full bg-[#1B4332]/5 text-[#1B4332] text-xs font-semibold">{x}</span>)}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="how">
                <AccordionTrigger data-testid="pdp-how-to-use-toggle" className="font-semibold">How to Use</AccordionTrigger>
                <AccordionContent className="text-sm text-[#4B5563] leading-relaxed">{p.howTo}</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
