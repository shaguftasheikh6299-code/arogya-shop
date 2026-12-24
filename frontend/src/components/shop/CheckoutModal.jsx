import { useState } from "react";
import { CheckCircle2, CreditCard, Banknote, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useStore, inr, PHONE } from "@/lib/store";

const EMPTY = { name: "", phone: "", address: "", pincode: "", payment: "cod" };

const waLink = (o) => {
  const lines = [
    `New Order ${o.id} - Utkarsh Arogya Centre`,
    ...o.items.map((i) => `• ${i.name} x${i.qty} = ₹${i.price * i.qty}`),
    `Total: ₹${o.total} (${o.payment === "cod" ? "Cash on Delivery" : "Pay Online"})`,
    `Name: ${o.name}`, `Phone: ${o.phone}`, `Address: ${o.address}, ${o.pincode}`,
  ];
  return `https://wa.me/91${PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
};

export const CheckoutModal = () => {
  const s = useStore();
  const [f, setF] = useState(EMPTY);
  const [order, setOrder] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(f.phone)) return toast.error("Enter a valid 10-digit mobile number");
    if (!/^\d{6}$/.test(f.pincode)) return toast.error("Enter a valid 6-digit pincode");
    if (f.payment === "online") toast.info("Razorpay will open here once your keys are connected. Order saved as Pay Online.");
    localStorage.setItem("uac_last_phone", f.phone);
    setOrder(s.placeOrder(f));
    setF(EMPTY);
  };
  const close = (o) => { s.setCheckoutOpen(o); if (!o) setOrder(null); };
  const input = "w-full h-12 rounded-xl border border-[#E7DFD5] bg-white px-4 text-sm outline-none focus:border-[#1B4332] transition-colors";

  return (
    <Dialog open={s.checkoutOpen} onOpenChange={close}>
      <DialogContent data-testid="checkout-modal" data-lenis-prevent className="max-w-lg w-[calc(100vw-1.5rem)] max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FAF8F5] border-[#E7DFD5]">
        {order ? (
          <div className="text-center py-4" data-testid="order-confirmation">
            <CheckCircle2 className="w-14 h-14 mx-auto text-[#15803D]" />
            <DialogTitle className="mt-4 text-2xl font-extrabold text-[#1B4332]">Order Placed!</DialogTitle>
            <DialogDescription className="mt-2 text-sm text-[#4B5563]">
              Order <b data-testid="order-id" className="text-[#1F2937]">{order.id}</b> · {inr(order.total)} · {order.payment === "cod" ? "Cash on Delivery" : "Pay Online"}
            </DialogDescription>
            <div className="mt-5 text-left bg-white rounded-2xl border border-[#E7DFD5] p-4 text-sm space-y-1">
              {order.items.map((i) => <div key={i.id} className="flex justify-between"><span>{i.name} × {i.qty}</span><b>{inr(i.price * i.qty)}</b></div>)}
            </div>
            <a href={waLink(order)} target="_blank" rel="noreferrer" data-testid="whatsapp-order-link"
              className="mt-5 h-12 rounded-full bg-[#25D366] text-white font-semibold flex items-center justify-center gap-2 hover:brightness-95">
              <MessageCircle className="w-5 h-5" /> Send order on WhatsApp
            </a>
            <button onClick={() => close(false)} data-testid="order-continue-btn" className="mt-3 text-sm font-semibold text-[#1B4332] underline">Continue shopping</button>
          </div>
        ) : s.items.length === 0 ? (
          <div className="py-8 text-center">
            <DialogTitle className="text-xl font-bold">Your cart is empty</DialogTitle>
            <DialogDescription className="mt-2 text-sm">Add a product to check out.</DialogDescription>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3" data-testid="checkout-form">
            <DialogTitle className="text-2xl font-extrabold text-[#1B4332]">Checkout</DialogTitle>
            <DialogDescription className="text-sm text-[#4B5563]">{s.count} item(s) · Total <b className="text-[#1F2937]">{inr(s.total)}</b>{s.discount > 0 && ` (saved ${inr(s.discount)} with ${s.coupon.code})`}</DialogDescription>
            <input required data-testid="checkout-name" placeholder="Full name" value={f.name} onChange={set("name")} className={input} />
            <input required data-testid="checkout-phone" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value.replace(/\D/g, "") })} className={input} />
            <textarea required data-testid="checkout-address" placeholder="House no, street, area, city" value={f.address} onChange={set("address")} className={`${input} h-24 py-3 resize-none`} />
            <input required data-testid="checkout-pincode" inputMode="numeric" maxLength={6} placeholder="Pincode" value={f.pincode} onChange={(e) => setF({ ...f, pincode: e.target.value.replace(/\D/g, "") })} className={input} />
            <p className="pt-2 text-sm font-semibold">Payment method</p>
            {[
              { v: "online", l: "Pay Online - Razorpay UPI/Card", I: CreditCard },
              { v: "cod", l: "Cash on Delivery", I: Banknote },
            ].map(({ v, l, I }) => (
              <label key={v} data-testid={`payment-${v}`} className={`flex items-center gap-3 h-14 px-4 rounded-xl border cursor-pointer transition-colors ${f.payment === v ? "border-[#1B4332] bg-[#1B4332]/5" : "border-[#E7DFD5] bg-white"}`}>
                <input type="radio" name="pay" value={v} checked={f.payment === v} onChange={set("payment")} className="accent-[#1B4332] w-4 h-4" />
                <I className="w-5 h-5 text-[#1B4332]" /><span className="text-sm font-medium">{l}</span>
              </label>
            ))}
            <button type="submit" data-testid="place-order-btn" className="w-full h-13 py-4 mt-2 rounded-full bg-[#1B4332] text-[#FAF8F5] font-semibold hover:bg-[#143225] transition-colors">
              Place Order · {inr(s.total)}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
