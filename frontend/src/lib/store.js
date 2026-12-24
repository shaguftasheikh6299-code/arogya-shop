import { createContext, useContext, useEffect, useMemo, useState, createElement } from "react";
import { DEFAULT_PRODUCTS, DEFAULT_ANNOUNCEMENTS } from "@/data/products";

export const PHONE = "8007309900";
export const FREE_SHIP = 499;
export const SHIPPING_FEE = 49;
export const COUPON = { code: "AROGYA10", pct: 10 };
export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export const DEFAULT_SETTINGS = {
  brandName: "Utkarsh Arogya",
  tagline: "CENTRE · NAGPUR",
  logoUrl: "",
  heroTag: "CLASSICAL AYURVEDA · SINCE VAIDYA TRADITION",
  heroLine1: "Ancient roots.",
  heroLine2: "Modern relief.",
  heroLine3: "Made in Nagpur.",
  heroSub: "Pain relief oils, joint balms and daily wellness blends — prepared by the Vaidyas of Utkarsh Arogya Centre and shipped to your doorstep.",
  heroImage: "",
  reviewText: "4.7/5 from 8,000+ happy customers",
  marqueeText: "Shallaki, Mahanarayan, Haridra, Kumkumadi, Nirgundi, Brahmi, Ashwagandha",
  card1Title: "Classical recipes",
  card1Desc: "Formulas from Ayurvedic texts, nothing synthetic.",
  card2Title: "Tested every batch",
  card2Desc: "Checked for purity before it leaves our pharmacy.",
  card3Title: "Ships in 24 hrs",
  card3Desc: "From Nagpur to anywhere in India.",
  card4Title: "Vaidya support",
  card4Desc: "WhatsApp our doctors for usage guidance.",
};

const usePersist = (key, initial) => {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(v));
  }, [key, v]);
  return [v, setV];
};

const Ctx = createContext(null);

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = usePersist("uac_products", DEFAULT_PRODUCTS);
  const [cart, setCart] = usePersist("uac_cart", []);
  const [orders, setOrders] = usePersist("uac_orders", []);
  const [announcements, setAnnouncements] = usePersist("uac_announcements", DEFAULT_ANNOUNCEMENTS);
  const [siteSettings, setSiteSettings] = usePersist("uac_settings", DEFAULT_SETTINGS);
  const [coupon, setCoupon] = usePersist("uac_coupon", null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [bestOnly, setBestOnly] = useState(false);

  const value = useMemo(() => {
    const items = cart
      .map((c) => ({ ...c, product: products.find((p) => p.id === c.id) }))
      .filter((c) => c.product);
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    const mrpTotal = items.reduce((s, i) => s + i.qty * i.product.mrp, 0);
    const discount = coupon ? Math.round((subtotal * coupon.pct) / 100) : 0;
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : SHIPPING_FEE;
    const total = subtotal - discount + shipping;

    const addToCart = (id, qty = 1) => {
      setCart((c) => {
        const ex = c.find((x) => x.id === id);
        return ex ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + qty } : x)) : [...c, { id, qty }];
      });
    };
    const setQty = (id, qty) =>
      setCart((c) => (qty <= 0 ? c.filter((x) => x.id !== id) : c.map((x) => (x.id === id ? { ...x, qty } : x))));
    const applyCoupon = (code) => {
      if (code.trim().toUpperCase() === COUPON.code) {
        setCoupon(COUPON);
        return true;
      }
      return false;
    };
    const placeOrder = (details) => {
      const order = {
        id: "UAC" + Date.now().toString().slice(-6),
        createdAt: new Date().toISOString(),
        status: "Pending",
        ...details,
        items: items.map((i) => ({ id: i.id, name: i.product.name, price: i.product.price, qty: i.qty })),
        subtotal, discount, shipping, total,
        coupon: coupon?.code || null,
      };
      setOrders((o) => [order, ...o]);
      setCart([]);
      setCoupon(null);
      return order;
    };

    return {
      products, setProducts, orders, setOrders, announcements, setAnnouncements,
      siteSettings, setSiteSettings,
      items, count, subtotal, mrpTotal, discount, shipping, total, coupon, setCoupon,
      addToCart, setQty, applyCoupon, placeOrder,
      cartOpen, setCartOpen, checkoutOpen, setCheckoutOpen, activeProduct, setActiveProduct,
      category, setCategory, search, setSearch, bestOnly, setBestOnly,
    };
  }, [products, cart, orders, announcements, siteSettings, coupon, cartOpen, checkoutOpen, activeProduct, category, search, bestOnly,
    setProducts, setCart, setOrders, setAnnouncements, setSiteSettings, setCoupon]);

  return createElement(Ctx.Provider, { value }, children);
};

export const useStore = () => useContext(Ctx);
