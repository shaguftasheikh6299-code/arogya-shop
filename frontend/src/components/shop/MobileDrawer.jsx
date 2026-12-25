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
  const waNumber = phone.length === 10 ? "91" + phone : phone;

  const goCategory = (cat) => {
    setCategory(cat);
    onClose();
    nav("/");
    setTimeout(() => {
      const el = document.getElementById("shop");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9998] flex">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-[82%] max-w-[330px] h-full bg-white shadow-2xl flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-8 pb-6">
          <span className="text-2xl font-bold tracking-tight text-[#184332]">
            Utkarsh <span className="font-normal text-[#184332]/80">Arogya</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 text-[#184332] hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 px-6 pb-8 space-y-5">
          {MENU_CATS.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goCategory(item.cat)}
                  className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332]"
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
                  >
                    <ChevronDown
                      className={openCat === item.label ? "w-4 h-4 rotate-180 transition-transform" : "w-4 h-4 transition-transform"}
                    />
                  </button>
                )}
              </div>
              {item.hasDrop && openCat === item.label && (
                <div className="pl-11 pt-2.5 flex flex-col gap-2 text-sm text-gray-600">
                  <button
                    type="button"
                    onClick={() => goCategory(item.cat)}
                    className="text-left hover:text-[#184332]"
                  >
                    View all {item.label} products
                  </button>
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => { onClose(); nav("/about"); }}
            className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] w-full text-left"
          >
            <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
            <span>About Us</span>
          </button>

          <button
            type="button"
            onClick={() => { onClose(); onTrackOrder(); }}
            className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] w-full text-left"
          >
            <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
            <span>Track Order</span>
          </button>

          <div>
            <button
              type="button"
              onClick={() => setHelpOpen(!helpOpen)}
              className="flex items-center justify-between w-full text-[17px] text-gray-800 hover:text-[#184332]"
            >
              <span className="flex items-center gap-4">
                <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
                <span>Help</span>
              </span>
              <ChevronDown
                className={helpOpen ? "w-4 h-4 text-gray-600 rotate-180 transition-transform" : "w-4 h-4 text-gray-600 transition-transform"}
              />
            </button>
            {helpOpen && (
              <div className="pl-11 pt-2.5 flex flex-col gap-2.5 text-sm text-gray-600">
                <a
                  href={"https://wa.me/" + waNumber + "?text=Hi%20Utkarsh%20Arogya%2C%20I%20need%20help"}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#184332]"
                >
                  WhatsApp Support
                </a>
                <button
                  type="
cd ~/arogya-shop/frontend
cat << 'EOF' > src/components/shop/MobileDrawer.jsx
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
  const waNumber = phone.length === 10 ? "91" + phone : phone;

  const goCategory = (cat) => {
    setCategory(cat);
    onClose();
    nav("/");
    setTimeout(() => {
      const el = document.getElementById("shop");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9998] flex">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-[82%] max-w-[330px] h-full bg-white shadow-2xl flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-8 pb-6">
          <span className="text-2xl font-bold tracking-tight text-[#184332]">
            Utkarsh <span className="font-normal text-[#184332]/80">Arogya</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 text-[#184332] hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 px-6 pb-8 space-y-5">
          {MENU_CATS.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goCategory(item.cat)}
                  className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332]"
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
                  >
                    <ChevronDown
                      className={openCat === item.label ? "w-4 h-4 rotate-180 transition-transform" : "w-4 h-4 transition-transform"}
                    />
                  </button>
                )}
              </div>
              {item.hasDrop && openCat === item.label && (
                <div className="pl-11 pt-2.5 flex flex-col gap-2 text-sm text-gray-600">
                  <button
                    type="button"
                    onClick={() => goCategory(item.cat)}
                    className="text-left hover:text-[#184332]"
                  >
                    View all {item.label} products
                  </button>
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => { onClose(); nav("/about"); }}
            className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] w-full text-left"
          >
            <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
            <span>About Us</span>
          </button>

          <button
            type="button"
            onClick={() => { onClose(); onTrackOrder(); }}
            className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] w-full text-left"
          >
            <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
            <span>Track Order</span>
          </button>

          <div>
            <button
              type="button"
              onClick={() => setHelpOpen(!helpOpen)}
              className="flex items-center justify-between w-full text-[17px] text-gray-800 hover:text-[#184332]"
            >
              <span className="flex items-center gap-4">
                <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
                <span>Help</span>
              </span>
              <ChevronDown
                className={helpOpen ? "w-4 h-4 text-gray-600 rotate-180 transition-transform" : "w-4 h-4 text-gray-600 transition-transform"}
              />
            </button>
            {helpOpen && (
              <div className="pl-11 pt-2.5 flex flex-col gap-2.5 text-sm text-gray-600">
                <a
                  href={"https://wa.me/" + waNumber + "?text=Hi%20Utkarsh%20Arogya%2C%20I%20need%20help"}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#184332]"
                >
                  WhatsApp Support
                </a>
                <button
                  type="
cd ~/arogya-shop/frontend
cat << 'EOF' > src/components/shop/MobileDrawer.jsx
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
  const waNumber = phone.length === 10 ? "91" + phone : phone;

  const goCategory = (cat) => {
    setCategory(cat);
    onClose();
    nav("/");
    setTimeout(() => {
      const el = document.getElementById("shop");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return createPortal(
    <div className="fixed inset-0 z-[9998] flex">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-[82%] max-w-[330px] h-full bg-white shadow-2xl flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-8 pb-6">
          <span className="text-2xl font-bold tracking-tight text-[#184332]">
            Utkarsh <span className="font-normal text-[#184332]/80">Arogya</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 text-[#184332] hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 px-6 pb-8 space-y-5">
          {MENU_CATS.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goCategory(item.cat)}
                  className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332]"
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
                  >
                    <ChevronDown
                      className={openCat === item.label ? "w-4 h-4 rotate-180 transition-transform" : "w-4 h-4 transition-transform"}
                    />
                  </button>
                )}
              </div>
              {item.hasDrop && openCat === item.label && (
                <div className="pl-11 pt-2.5 flex flex-col gap-2 text-sm text-gray-600">
                  <button
                    type="button"
                    onClick={() => goCategory(item.cat)}
                    className="text-left hover:text-[#184332]"
                  >
                    View all {item.label} products
                  </button>
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => { onClose(); nav("/about"); }}
            className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] w-full text-left"
          >
            <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
            <span>About Us</span>
          </button>

          <button
            type="button"
            onClick={() => { onClose(); onTrackOrder(); }}
            className="flex items-center gap-4 text-[17px] text-gray-800 hover:text-[#184332] w-full text-left"
          >
            <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
            <span>Track Order</span>
          </button>

          <div>
            <button
              type="button"
              onClick={() => setHelpOpen(!helpOpen)}
              className="flex items-center justify-between w-full text-[17px] text-gray-800 hover:text-[#184332]"
            >
              <span className="flex items-center gap-4">
                <span className="w-7 h-7 rounded-full shrink-0 bg-[#184332]" />
                <span>Help</span>
              </span>
              <ChevronDown
                className={helpOpen ? "w-4 h-4 text-gray-600 rotate-180 transition-transform" : "w-4 h-4 text-gray-600 transition-transform"}
              />
            </button>
            {helpOpen && (
              <div className="pl-11 pt-2.5 flex flex-col gap-2.5 text-sm text-gray-600">
                <a
                  href={"https://wa.me/" + waNumber + "?text=Hi%20Utkarsh%20Arogya%2C%20I%20need%20help"}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#184332]"
                >
                  WhatsApp Support
                </a>
                <button
                  type="button"
                  onClick={() => { onClose(); onTrackOrder(); }}
                  className="text-left hover:text-[#184332]"
                >
                  My Orders & Tracking
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
