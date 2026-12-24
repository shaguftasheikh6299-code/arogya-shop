import { motion } from "framer-motion";
import { Leaf, FlaskConical, Truck, HeartHandshake, MapPin } from "lucide-react";
import { IMG } from "@/data/products";
import { useStore } from "@/lib/store";

const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } };

export const TrustStrip = () => {
  const { siteSettings } = useStore();
  const TRUST = [
    { I: Leaf, t: siteSettings?.card1Title || "Classical recipes", d: siteSettings?.card1Desc || "Formulas from Ayurvedic texts, nothing synthetic." },
    { I: FlaskConical, t: siteSettings?.card2Title || "Tested every batch", d: siteSettings?.card2Desc || "Checked for purity before it leaves our pharmacy." },
    { I: Truck, t: siteSettings?.card3Title || "Ships in 24 hrs", d: siteSettings?.card3Desc || "From Nagpur to anywhere in India." },
    { I: HeartHandshake, t: siteSettings?.card4Title || "Vaidya support", d: siteSettings?.card4Desc || "WhatsApp our doctors for usage guidance." },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-6" data-testid="trust-strip">
      {TRUST.map(({ I, t, d }, k) => (
        <motion.div key={k} {...reveal} transition={{ ...reveal.transition, delay: k * 0.08 }}>
          <div className="w-12 h-12 rounded-2xl bg-[#184332] text-[#FAF8F5] flex items-center justify-center"><I className="w-5 h-5" /></div>
          <p className="mt-4 font-bold text-[#1F2937]">{t}</p>
          <p className="mt-1 text-sm text-[#4B5563]">{d}</p>
        </motion.div>
      ))}
    </section>
  );
};

export const About = () => {
  const { siteSettings } = useStore();
  return (
    <section id="about" data-testid="about-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 scroll-mt-28">
      <div className="grid lg:grid-cols-12 gap-6">
        <motion.div {...reveal} className="lg:col-span-7 relative rounded-[28px] overflow-hidden min-h-[320px] lg:min-h-[520px]">
          <img src={siteSettings?.aboutImage || IMG.herbs} alt={siteSettings?.aboutTitle || "Utkarsh Arogya Centre"} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#184332]/90 via-[#184332]/20 to-transparent" />
          <div className="absolute bottom-0 p-6 sm:p-10 text-[#FAF8F5]">
            <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#FBBF24]">{siteSettings?.aboutTag || "Our Story"}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-xl">{siteSettings?.aboutTitle || "From our Nagpur clinic to your home."}</h2>
          </div>
        </motion.div>
        <div className="lg:col-span-5 grid gap-6">
          <motion.div {...reveal} className="rounded-[28px] bg-white border border-[#E7DFD5] p-6 sm:p-8">
            <p className="text-[#4B5563] leading-relaxed">
              {siteSettings?.aboutText || "Utkarsh Arogya Centre has helped thousands of families in Nagpur with time-tested Ayurvedic care. Now, the same oils and remedies our Vaidyas use every day are available online — prepared in small batches and shipped fresh."}
            </p>
          </motion.div>
          <motion.div {...reveal} className="rounded-[28px] bg-[#D97706] text-white p-6 sm:p-8">
            <MapPin className="w-6 h-6" />
            <p className="mt-3 font-bold text-lg">{siteSettings?.addressLine1 || "Kamal Chowk, Balabhaupeth"}</p>
            <p className="text-white/90 text-sm">{siteSettings?.addressLine2 || "Nagpur 440017 · Branches in Mankapur & Nandanvan"}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
