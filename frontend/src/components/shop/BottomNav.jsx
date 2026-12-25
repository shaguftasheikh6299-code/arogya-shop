import React from "react";
import { Home, ShoppingBag, Info, MessageCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useStore } from "@/lib/store";

export default function BottomNav() {
  const nav = useNavigate();
  const loc = useLocation();
  const { settings } = useStore();
  const phone = (settings?.whatsapp || settings?.phone || "9325644663").replace(/\D/g, "");
  const waNumber = phone.length === 10 ? `91${phone}` : phone;

  const goShop = () => {
    if (loc.pathname !== "/") {
      nav("/");
      setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 120);
    } else {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 px-2 py-1.5 flex items-center justify-around shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
      <button onClick={() => { nav("/"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-[#184332]">
        <Home className="w-5 h-5" />
        <span>Home</span>
      </button>
      <button onClick={goShop} className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-gray-600 hover:text-[#184332]">
        <ShoppingBag className="w-5 h-5" />
        <span>Shop</span>
      </button>
      <button onClick={() => nav("/about")} className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-gray-600 hover:text-[#184332]">
        <Info className="w-5 h-5" />
        <span>About</span>
      </button>
      <a href={`https://wa.me/${waNumber}?text=Hi%20Utkarsh%20Arogya%2C%20I%20need%20help%20with%20an%20order`} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-emerald-700">
        <MessageCircle className="w-5 h-5" />
        <span>Chat</span>
      </a>
    </nav>
  );
}
