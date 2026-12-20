import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useStore, inr, FREE_SHIP } from "@/lib/store";

export const CartDrawer = () => {
  const s = useStore();
  const [code, setCode] = useState("");
  const left = Math.max(0, FREE_SHIP - s.subtotal);
  const pct = Math.min(100, (s.subtotal / FREE_SHIP) * 100);

  const apply = () => {
    if (s.applyCoupon(code)) { toast.success("AROGYA10 applied — 10% off"); setCode(""); }
    else toast.error("Invalid coupon code");
  };

  return (
    <Sheet open={s.cartOpen} onOpenChange={s.setCartOpen}>
      <SheetContent data-testid="cart-drawer" data-lenis-prevent className="w-full sm:max-w-md p-0 flex flex-col bg-[#FAF8F5]">
        <SheetHeader className="px-5 pt-5 pb-4 border-b border-[#E7DFD5] text-left">
          <SheetTitle className="text-xl font-extrabold text-[#1B4332]">Your Cart ({s.count})</SheetTitle>
          <SheetDescription className="sr-only">Items in your cart</SheetDescription>
          <div className="pt-2" data-testid="free-shipping-progress">
            <p className="text-xs font-medium text-[#1F2937]">
              {left > 0 ? <>Add <b className="text-[#D97706]">{inr(left)}</b> more for <b>FREE shipping</b></> : <b className="text-[#15803D]">You've unlocked FREE shipping!</b>}
            </p>
            <div className="mt-2 h-2 rounded-full bg-[#E7DFD5] overflow-hidden">
              <motion.div className="h-full bg-[#1B4332] rounded-full" animate={{ width: `${pct}%` }} transition={{ duration: 0.5 }} />
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {s.items.length === 0 && (
            <div className="text-center py-16" data-testid="cart-empty">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#6B7280]" />
              <p className="mt-3 font-semibold">Your cart is empty</p>
              <button onClick={() => s.setCartOpen(false)} className="mt-4 text-sm font-semibold text-[#D97706] underline">Continue shopping</button>
            </div>
          )}
          {s.items.map((i) => (
            <div key={i.id} className="flex gap-3 bg-white rounded-2xl p-3 border border-[#E7DFD5]" data-testid={`cart-item-${i.id}`}>
              <img src={i.product.image} alt="" className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm leading-snug line-clamp-2">{i.product.name}</p>
                <p className="text-sm mt-1"><b className="text-[#1B4332]">{inr(i.product.price)}</b> <s className="text-xs text-[#6B7280]">{inr(i.product.mrp)}</s></p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center h-8 rounded-full border border-[#E7DFD5]">
                    <button data-testid={`cart-qty-minus-${i.id}`} onClick={() => s.setQty(i.id, i.qty - 1)} className="w-8 h-full flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
                    <span data-testid={`cart-qty-${i.id}`} className="w-6 text-center text-sm font-bold">{i.qty}</span>
                    <button data-testid={`cart-qty-plus-${i.id}`} onClick={() => s.setQty(i.id, i.qty + 1)} className="w-8 h-full flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <button data-testid={`cart-remove-${i.id}`} onClick={() => s.setQty(i.id, 0)} className="text-[#6B7280] hover:text-red-600" aria-label="Remove"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {s.items.length > 0 && (
          <div className="border-t border-[#E7DFD5] px-5 py-4 bg-white space-y-3">
            {s.coupon ? (
              <div className="flex items-center justify-between text-sm bg-[#1B4332]/5 rounded-xl px-3 py-2" data-testid="coupon-applied">
                <span className="flex items-center gap-2 font-semibold text-[#1B4332]"><Tag className="w-4 h-4" /> {s.coupon.code} applied</span>
                <button data-testid="coupon-remove-btn" onClick={() => s.setCoupon(null)} className="text-xs text-[#6B7280] underline">Remove</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input data-testid="coupon-input" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code (try AROGYA10)"
                  className="flex-1 h-11 rounded-full border border-[#E7DFD5] px-4 text-sm outline-none focus:border-[#1B4332] uppercase placeholder:normal-case" />
                <button data-testid="coupon-apply-btn" onClick={apply} className="h-11 px-5 rounded-full bg-[#1F2937] text-white text-sm font-semibold">Apply</button>
              </div>
            )}
            <div className="text-sm space-y-1.5">
              <Row l="Subtotal" r={inr(s.subtotal)} />
              {s.discount > 0 && <Row l="Coupon discount" r={"− " + inr(s.discount)} c="text-[#15803D]" />}
              <Row l="Shipping" r={s.shipping ? inr(s.shipping) : "FREE"} />
              <div className="flex justify-between pt-2 border-t border-dashed border-[#E7DFD5] text-base font-extrabold">
                <span>Total</span><span data-testid="cart-total">{inr(s.total)}</span>
              </div>
            </div>
            <motion.button whileTap={{ scale: 0.98 }} data-testid="checkout-btn" onClick={() => { s.setCartOpen(false); s.setCheckoutOpen(true); }}
              className="w-full h-13 py-4 rounded-full bg-[#1B4332] text-[#FAF8F5] font-semibold hover:bg-[#143225] transition-colors">
              Checkout · {inr(s.total)}
            </motion.button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

const Row = ({ l, r, c = "" }) => (
  <div className={`flex justify-between ${c}`}><span className="text-[#4B5563]">{l}</span><span className="font-semibold">{r}</span></div>
);
