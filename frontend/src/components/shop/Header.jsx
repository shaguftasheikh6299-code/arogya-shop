import MobileDrawer from "@/components/shop/MobileDrawer";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { useStore } from "@/lib/store";
import { PackageSearch } from "lucide-react";
import TrackOrderModal from "@/components/TrackOrderModal";

const scrollToShop = () => setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 60);

export const Header = () => {
  const { count, setCartOpen, setCategory, setBestOnly, search, setSearch } = useStore();
  const [menu, setMenu] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const nav = useNavigate();
  const loc = useLocation();

  const go = (fn) => {
    fn();
    setMenu(false);
    if (loc.pathname !== "/") nav("/");
    scrollToShop();
  };
  const links = [
    { label: "Shop All", id: "nav-shop-all", on: () => go(() => { setCategory("All"); setBestOnly(false); }) },
    { label: "Combos", id: "nav-combos", on: () => go(() => { setCategory("Combos"); setBestOnly(false); }) },
    { label: "Best Sellers", id: "nav-best-sellers", on: () => go(() => { setCategory("All"); setBestOnly(true); }) },
    { label: "About", id: "nav-about", on: () => { setMenu(false); if (loc.pathname !== "/") nav("/"); setTimeout(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }), 60); } },
  ];

  const searchBox = (id) => (
    <label className="flex items-center gap-2 bg-white border border-[#E7DFD5] rounded-full px-4 h-10 w-full focus-within:border-[#1B4332] transition-colors">
      <Search className="w-4 h-4 text-[#6B7280]" />
      <input
        data-testid={id}
        value={search}
        onChange={(e) => { setSearch(e.target.value); if (loc.pathname !== "/") nav("/"); }}
        onKeyDown={(e) => e.key === "Enter" && scrollToShop()}
        placeholder="Search oils, balms, churna…"
        className="bg-transparent outline-none text-sm w-full placeholder:text-[#6B7280]"
      />
    </label>
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/85 backdrop-blur-xl border-b border-[#E7DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        <button data-testid="mobile-menu-btn" onClick={() => setMenu(!menu)} className="lg:hidden p-2 -ml-2" aria-label="Menu">
          {menu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 ml-8 text-sm font-medium">
          {links.map((l) => (
            <button key={l.id} data-testid={l.id} onClick={l.on} className="relative group text-[#1F2937] hover:text-[#1B4332]">
              {l.label}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#D97706] group-hover:w-full transition-[width] duration-300" />
            </button>
          ))}
        </nav>
        <div className="hidden md:block flex-1 max-w-xs ml-auto">{searchBox("search-input")}</div>
        <button
            type="button"
            onClick={() => setTrackOpen(true)}
            aria-label="Track order"
            title="Track Order"
            className="ml-auto md:ml-0 px-3 h-10 rounded-full border border-[#184332]/25 text-[#184332] flex items-center gap-1.5 text-xs font-medium whitespace-nowrap hover:bg-[#184332]/10 transition-colors"
          >
            <PackageSearch className="w-4 h-4 shrink-0" />
            <span>My Orders</span>
          </button>
          <motion.button
          whileTap={{ scale: 0.9 }}
          data-testid="cart-icon-btn"
          onClick={() => setCartOpen(true)}
          className="relative w-11 h-11 rounded-full bg-[#1B4332] text-[#FAF8F5] flex items-center justify-center hover:bg-[#143225] transition-colors"
          aria-label="Open cart"
        >
          <ShoppingBag className="w-[18px] h-[18px]" />
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                data-testid="cart-badge"
                className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#D97706] text-white text-[11px] font-bold flex items-center justify-center"
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      <div className="md:hidden px-4 pb-3">{searchBox("search-input-mobile")}</div>
      <AnimatePresence>
        {menu && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-[#E7DFD5] bg-[#FAF8F5]"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <button key={l.id} data-testid={`m-${l.id}`} onClick={l.on} className="text-left py-3 text-lg font-semibold text-[#1B4332] border-b border-[#E7DFD5]/60">
                  {l.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
          <TrackOrderModal open={trackOpen} onClose={() => setTrackOpen(false)} />
          <MobileDrawer open={menu} onClose={() => setMenu(false)} onTrackOrder={() => setTrackOpen(true)} />
    </header>
  );
};
