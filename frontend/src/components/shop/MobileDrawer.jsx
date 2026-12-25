import React, { useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/lib/store";

const MENU_CATS = [
  { label: "Shop All", dot: "#184332", cat: "All", hasDrop: false },
  { label: "Pain", dot: "#4FC3F7", cat: "Pain", hasDrop: true },
  { label: "Sleep", dot: "#80CBC4", cat: "Sleep", hasDrop: true },
  { label: "Muscle", dot: "#B39DDB", cat: "Muscle", hasDrop: true },
  { label: "Nasal", dot: "#9CCC65", cat: "Nasal", hasDrop: true },
  { label: "Skin", dot: "#E6C15A", cat: "Skin", hasDrop: true },
];

export default function MobileDrawer({ open, onClose, onTrackOrder }) {
  const nav = useNavigate();
  const { setCategory, settings } = useStore();
  const [openCat, setOpenCat] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);

  if (!open) return null;

  const phone = (settings?.whatsapp || settings?.phone || "9325644663").replace(/\D/g, "");
  const waNumber = phone.length === 10 ? `91${phone}` : phone;

  const goCategory = (cat) => {
    setCategory(cat);
    onClose();
    nav("/");
    setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 120);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9998] flex">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />

      {/* Slide-out Panel */}
      <div className="relative z-10 w-[82%] max-w-[330px] h-full bg-white shadow-2xl flex flex-col overflow-y-auto animate-in slide-in-from-left duration-200">
        {/* Top Logo + Close */}
        <div className="flex items-center justify-between px-6 pt-8 pb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#184332]">
              Utkarsh <span className="font-normal text-[#184332]/80">Arogya</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 text-[#184332] hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6 stroke-[1.7]" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 px-6 pb-8 space-y-5">
          {MENU_CATS.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goCategory(item.cat)}
                  className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] transition-colors"
                >
                  <span
                    className="w-7 h-7 rounded-full shrink-0"
                    style={{ backgroundColor: item.dot }}
                  />
                  <span>{item.label}</span>
                </button>
                {item.hasDrop && (
                  <button
                    type="button"
                    onClick={() => setOpenCat(openCat === item.label ? null : item.label)}
                    className="p-1 text-gray-600"
python3 - << 'EOF'
p = "src/components/shop/Header.jsx"
s = open(p).read()

if "MobileDrawer" not in s:
    s = s.replace(
        'import TrackOrderModal from "@/components/TrackOrderModal";',
        'import TrackOrderModal from "@/components/TrackOrderModal";\nimport MobileDrawer from "@/components/shop/MobileDrawer";'
    )
    s = s.replace(
        '<TrackOrderModal open={trackOpen} onClose={() => setTrackOpen(false)} />',
        '<TrackOrderModal open={trackOpen} onClose={() => setTrackOpen(false)} />\n      <MobileDrawer open={menu} onClose={() => setMenu(false)} onTrackOrder={() => setTrackOpen(true)} />'
    )
    open(p, "w").write(s)
    print("MobileDrawer connected in Header.jsx!")
else:
    print("Already connected!")
