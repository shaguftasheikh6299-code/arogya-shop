import { createContext, useContext, useEffect, useMemo, useState, useCallback, createElement } from "react";
import { DEFAULT_PRODUCTS, DEFAULT_ANNOUNCEMENTS } from "@/data/products";

const API_BASE = (process.env.REACT_APP_BACKEND_URL || "https://arogya-shop.onrender.com").replace(/\/$/, "") + "/api";

export const PHONE = "8007309900";
export const FREE_SHIP = 499;
export const SHIPPING_FEE = 49;
export const COUPON = { code: "AROGYA10", pct: 10 };
export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export const DEFAULT_SETTINGS = {
  brandName: "Utkarsh Arogya",
  tagline: "",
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
      return s ?
cd ~/arogya-shop/frontend
cat << 'EOF' > src/lib/store.js
import { createContext, useContext, useEffect, useMemo, useState, useCallback, createElement } from "react";
import { DEFAULT_PRODUCTS, DEFAULT_ANNOUNCEMENTS } from "@/data/products";

const API_BASE = (process.env.REACT_APP_BACKEND_URL || "https://arogya-shop.onrender.com").replace(/\/$/, "") + "/api";

export const PHONE = "8007309900";
export const FREE_SHIP = 499;
export const SHIPPING_FEE = 49;
export const COUPON = { code: "AROGYA10", pct: 10 };
export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export const DEFAULT_SETTINGS = {
  brandName: "Utkarsh Arogya",
  tagline: "",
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
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  }, [key, v]);
  return [v, setV];
};

const Ctx = createContext(null);

export const StoreProvider = ({ children }) => {
  const [products, setProductsState] = usePersist("uac_products", DEFAULT_PRODUCTS);
  const [cart, setCart] = usePersist("uac_cart", []);
  const [orders, setOrdersState] = usePersist("uac_orders", []);
  const [announcements, setAnnouncementsState] = usePersist("uac_announcements", DEFAULT_ANNOUNCEMENTS);
  const [siteSettings, setSiteSettingsState] = usePersist("uac_settings", DEFAULT_SETTINGS);
  const [coupon, setCoupon] = usePersist("uac_coupon", null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [bestOnly, setBestOnly] = useState(false);

  // Load live data from MongoDB backend on startup
  useEffect(() => {
    fetch(`${API_BASE}/settings`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.siteSettings && Object.keys(data.siteSettings).length > 0) {
          setSiteSettingsState({ ...DEFAULT_SETTINGS, ...data.siteSettings });
        }
        if (Array.isArray(data.announcements) && data.announcements.length > 0) {
          setAnnouncementsState(data.announcements);
        }
      })
      .catch(() => {});

    fetch(`${API_BASE}/products`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProductsState(data);
        }
      })
      .catch(() => {});

    fetch(`${API_BASE}/orders`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setOrdersState(data);
        }
      })
      .catch(() => {});
  }, [setSiteSettingsState, setAnnouncementsState, setProductsState, setOrdersState]);

  const setSiteSettings = useCallback((next) => {
    setSiteSettingsState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteSettings: val, announcements }),
      }).catch(() => {});
      return val;
    });
  }, [announcements, setSiteSettingsState]);

  const setAnnouncements = useCallback((next) => {
    setAnnouncementsState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteSettings, announcements: val }),
      }).catch(() => {});
      return val;
    });
  }, [siteSettings, setAnnouncementsState]);

  const setProducts = useCallback((next) => {
    setProductsState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      // Sync added / updated products
      val.forEach((p) => {
        const old = prev.find((x) => x.id === p.id);
        if (!old || JSON.stringify(old) !== JSON.stringify(p)) {
          fetch(`${API_BASE}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(p),
          }).catch(() => {});
        }
      });
      // Sync deleted products
      prev.forEach((old) => {
        if (!val.find((x) => x.id === old.id)) {
          fetch(`${API_BASE}/products/${encodeURIComponent(old.id)}`, {
            method: "DELETE",
          }).catch(() => {});
        }
      });
      return val;
    });
  }, [setProductsState]);

  const setOrders = useCallback((next) => {
    setOrdersState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      val.forEach((o) => {
        const old = prev.find((x) => x.id === o.id);
        if (!old) {
          fetch(`${API_BASE}/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(o),
          }).catch(() => {});
        } else if (old.status !== o.status) {
          fetch(`${API_BASE}/orders/${encodeURIComponent(o.id)}/status`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: o.status }),
          }).catch(() => {});
        }
      });
      return val;
    });
  }, [setOrdersState]);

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
        const hit = c.find((x) => x.id === id);
        return hit ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + qty } : x)) : [...c, { id, qty }];
      });
    };
    const setQty = (id, qty) => {
      setCart((c) => (qty <= 0 ? c.filter((x) => x.id !== id) : c.map((x) => (x.id === id ? { ...x, qty } : x))));
    };
    const applyCoupon = (code) => {
      if (String(code).trim().toUpperCase() === COUPON.code) {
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
  }, [products, cart, orders, announcements, siteSettings, coupon, cartOpen, checkoutOpen, activeProduct, category, search, bestOnly, setProducts, setCart, setOrders, setAnnouncements, setSiteSettings, setCoupon]);

  return createElement(Ctx.Provider, { value }, children);
};

export const useStore = () => useContext(Ctx);
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  }, [key, v]);
  return [v, setV];
};

const Ctx = createContext(null);

export const StoreProvider = ({ children }) => {
  const [products, setProductsState] = usePersist("uac_products", DEFAULT_PRODUCTS);
  const [cart, setCart] = usePersist("uac_cart", []);
  const [orders, setOrdersState] = usePersist("uac_orders", []);
  const [announcements, setAnnouncementsState] = usePersist("uac_announcements", DEFAULT_ANNOUNCEMENTS);
  const [siteSettings, setSiteSettingsState] = usePersist("uac_settings", DEFAULT_SETTINGS);
  const [coupon, setCoupon] = usePersist("uac_coupon", null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [bestOnly, setBestOnly] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/settings`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.siteSettings && Object.keys(data.siteSettings).length > 0) {
          setSiteSettingsState({ ...DEFAULT_SETTINGS, ...data.siteSettings });
        }
        if (Array.isArray(data.announcements) && data.announcements.length > 0) {
          setAnnouncementsState(data.announcements);
        }
      })
      .catch(() => {});

    fetch(`${API_BASE}/products`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProductsState(data);
        }
      })
      .catch(() => {});

    fetch(`${API_BASE}/orders`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setOrdersState(data);
        }
      })
      .catch(() => {});
  }, [setSiteSettingsState, setAnnouncementsState, setProductsState, setOrdersState]);

  const setSiteSettings = useCallback((next) => {
    setSiteSettingsState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteSettings: val, announcements }),
      }).catch(() => {});
      return val;
    });
  }, [announcements, setSiteSettingsState]);

  const setAnnouncements = useCallback((next) => {
    setAnnouncementsState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteSettings, announcements: val }),
      }).catch(() => {});
      return val;
    });
  }, [siteSettings, setAnnouncementsState]);

  const setProducts = useCallback((next) => {
    setProductsState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      val.forEach((p) => {
        const old = prev.find((x) => x.id === p.id);
        if (!old || JSON.stringify(old) !== JSON.stringify(p)) {
          fetch(`${API_BASE}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(p),
          }).catch(() => {});
        }
      });
      prev.forEach((old) => {
        if (!val.find((x) => x.id === old.id)) {
          fetch(`${API_BASE}/products/${encodeURIComponent(old.id)}`, {
            method: "DELETE",
          }).catch(() => {});
        }
      });
      return val;
    });
  }, [setProductsState]);

  const setOrders = useCallback((next) => {
    setOrdersState((prev) => {
      const val = typeof next === "function" ? next(prev) : next;
      val.forEach((o) => {
        const old = prev.find((x) => x.id === o.id);
        if (!old) {
          fetch(`${API_BASE}/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(o),
          }).catch(() => {});
        } else if (old.status !== o.status) {
          fetch(`${API_BASE}/orders/${encodeURIComponent(o.id)}/status`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: o.status }),
          }).catch(() => {});
        }
      });
      return val;
    });
  }, [setOrdersState]);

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
        const hit = c.find((x) => x.id === id);
        return hit ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + qty } : x)) : [...c, { id, qty }];
      });
    };
    const setQty = (id, qty) => {
      setCart((c) => (qty <= 0 ? c.filter((x) => x.id !== id) : c.map((x) => (x.id === id ? { ...x, qty } : x))));
    };
    const applyCoupon = (code) => {
      if (String(code).trim().toUpperCase() === COUPON.code) {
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
  }, [products, cart, orders, announcements, siteSettings, coupon, cartOpen, checkoutOpen, activeProduct, category, search, bestOnly, setProducts, setCart, setOrders, setAnnouncements, setSiteSettings, setCoupon]);

  return createElement(Ctx.Provider, { value }, children);
};

export const useStore = () => useContext(Ctx);
