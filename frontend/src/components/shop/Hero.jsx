import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Star, Leaf } from "lucide-react";
import { IMG } from "@/data/products";
import { useStore } from "@/lib/store";

const EASE = [0.22, 1, 0.36, 1];

const MaskLine = ({ children, i, className }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1, delay: 0.15 + i * 0.13, ease: EASE }}
    >
      {children}
    </motion.span>
  </span>
);

export const Hero = () => {
  const { setCategory, setBestOnly, siteSettings } = useStore();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  const LINES = [
    { t: siteSettings?.heroLine1 || "Ancient roots.", c: "text-[#1B4332]" },
    { t: siteSettings?.heroLine2 || "Modern relief.", c: "text-[#D97706] italic" },
    { t: siteSettings?.heroLine3 || "Made in Nagpur.", c: "text-[#1B4332]" },
  ];

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const toShop = (cat) => {
    setCategory(cat);
    setBestOnly(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} data-testid="hero-section" className="relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#D97706]/10 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <div className="lg:col-span-7 relative z-10">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-bold text-[#D97706] mb-6">
            <Leaf className="w-3.5 h-3.5" /> {siteSettings?.heroTag || "Classical Ayurveda · Since Vaidya tradition"}
          </motion.p>
          <h1 className="font-extrabold tracking-[-0.035em] leading-[0.98] text-[44px] sm:text-6xl lg:text-[84px]">
            {LINES.map((l, i) => <MaskLine key={i} i={i} className={l.c}>{l.t}</MaskLine>)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-7 max-w-lg text-base sm:text-lg text-[#4B5563] leading-relaxed">
            {siteSettings?.heroSub || "Pain relief oils, joint balms and daily wellness blends — prepared by the Vaidyas of Utkarsh Arogya Centre and shipped to your doorstep."}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="mt-9 flex flex-wrap gap-3">
            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} data-testid="hero-shop-now-btn" onClick={() => toShop("All")}
              className="group h-14 px-8 rounded-full bg-[#1B4332] text-[#FAF8F5] font-semibold flex items-center gap-2 shadow-[0_12px_30px_-12px_rgba(27,67,50,0.6)] hover:bg-[#143225] transition-colors">
              Shop Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} data-testid="hero-explore-combos-btn" onClick={() => toShop("Combos")}
              className="h-14 px-8 rounded-full border-2 border-[#1B4332] text-[#1B4332] font-semibold hover:bg-[#1B4332] hover:text-[#FAF8F5] transition-colors">
              Explore Combos
            </motion.button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex items-center gap-4 text-sm">
            <div className="flex">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="w-4 h-4 fill-[#D97706] text-[#D97706]" />)}</div>
            <span className="text-[#4B5563]">{siteSettings?.reviewText || "4.7/5 from 8,000+ happy customers"}</span>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative" style={{ perspective: 1200 }} onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 240px 240px 28px 28px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 240px 240px 28px 28px)" }}
            transition={{ duration: 1.3, delay: 0.3, ease: EASE }}
            style={{ rotateX: rx, rotateY: ry }}
            className="relative aspect-[4/5] w-full max-w-[460px] mx-auto overflow-hidden bg-[#1B4332]"
          >
            <motion.img style={{ y: imgY, scale: 1.15 }} src={siteSettings?.heroImage || IMG.oil1} alt="Vatari Pain Relief Taila" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_30%,rgba(27,67,50,0.55)_100%)]" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.7, ease: EASE }}
            className="absolute left-0 sm:-left-4 bottom-10 bg-white/90 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white w-52">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D97706] font-bold">Best Seller</p>
            <p className="font-bold text-[#1B4332] mt-1">Vatari Pain Relief Taila</p>
            <p className="text-sm mt-1"><b>₹349</b> <s className="text-[#6B7280]">₹499</s></p>
          </motion.div>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -top-2 right-0 sm:right-4 w-24 h-24 sm:w-28 sm:h-28">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <circle cx="50" cy="50" r="49" fill="#D97706" />
              <text fontSize="9.5" fontWeight="700" letterSpacing="2.4" fill="#FAF8F5">
                <textPath href="#circ">100% AYURVEDIC · NO PARABENS · </textPath>
              </text>
              <path d="M50 34c6 5 8 10 8 14a8 8 0 0 1-16 0c0-4 2-9 8-14z" fill="#FAF8F5" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
