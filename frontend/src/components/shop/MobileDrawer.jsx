import React, { useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/lib/store";

const CATS = [
  { label: "Shop All", dot: "#184332", cat: "All" },
  { label: "Pain", dot: "#4FC3F7", cat: "Pain", drop: true },
  { label: "Sleep", dot: "#80CBC4", cat: "Sleep", drop: true },
  { label: "Muscle", dot: "#B39DDB", cat: "Muscle", drop: true },
  { label: "Nasal", dot: "#9CCC65", cat: "Nasal", drop: true },
  { label: "Skin", dot: "#E6C15A", cat: "Skin", drop: true },
];

export default function MobileDrawer({ open, onClose, onTrackOrder }) {
  const nav = useNavigate();
  const { setCategory, settings } = useStore();
  const [openCat, setOpenCat] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);

  if (!open) return null;

  const raw = (settings?.whatsapp || settings?.phone || "9325644663").replace(/\D/g, "");
  const wa = raw.length === 10 ? "91" + raw : raw;

  const go = (cat) => {
    setCategory(cat);
    onClose();
    nav("/");
    setTimeout(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9998] flex">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-[82%] max-w-[330px] h-full bg-white shadow-2xl flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-8 pb-6">
          <span className="text-2xl font-bold text-[#184332]">Utkarsh Arogya</span>
          <button type="button" onClick={onClose} className="p-1.5 text-[#184332]">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 px-6 pb-8 space-y-5">
          {CATS.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <button type="button" onClick={() => go(item.cat)} className="flex items-center gap-4 text-[17px] text-gray-800">
                  <span className="w-7 h-7 rounded-full" style={{ backgroundColor: item.dot }} />
                  <span>{item.label}</span>
                </button>
                {item.drop && (
                  <button type="button" onClick={() => setOpenCat(openCat === item.label ? null : item.label)} className="p-1">
                    <ChevronDown className={openCat === item.label ? "w-4 h-4 rotate-180" : "w-4 h-4"} />
                  </button>
                )}
              </div>
              {item.drop && openCat === item.label && (
                <button type="button" onClick={() => go(item.cat)} className="pl-11 pt-2 text-sm text-gray-600">
                  View all {item.label}
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={() => { onClose(); nav("/about"); }} className="flex items-center gap-4 text-[17px] text-gray-800 w-full">
            <span className="w-7 h-7 rounded-full bg-[#184332]" />
            <span>About Us</span>
          </button>

          <button type="button" onClick={() => { onClose(); onTrackOrder(); }} className="flex items-center gap-4 text-[17px] text-gray-800 w-full">
            <span className="w-7 h-7 rounded-full bg-[#184332]" />
            <span>Track Order</span>
          </button>

          <div>
            <button type="button" onClick={() => setHelpOpen(!helpOpen)} className="flex items-center justify-between w-full text-[17px] text-gray-800">
              <span className="flex items-center gap-4">
                <span className="w-7 h-7 rounded-full bg-[#184332]" />
                <span>Help</span>
              </span>
              <ChevronDown className={helpOpen ? "w-4 h-4 rotate-180" : "w-4 h-4"} />
            </button>
            {helpOpen && (
              <div className="pl-11 pt-2 flex flex-col gap-2 text-sm text-gray-600">
                <a href={"https://wa.me/" + wa} target="_blank" rel="noreferrer">WhatsApp Support</a>
                <button type="button" onClick={() => { onClose(); onTrackOrder(); }} className="text-left">My Orders</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
