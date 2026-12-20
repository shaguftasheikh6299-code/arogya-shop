import { Link } from "react-router-dom";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { PHONE } from "@/lib/store";

const POLICIES = [
  ["privacy-policy", "Privacy Policy"],
  ["terms-and-conditions", "Terms & Conditions"],
  ["shipping-policy", "Shipping Policy"],
  ["refund-policy", "Refund Policy"],
];

export const Footer = () => (
  <footer className="bg-[#1B4332] text-[#FAF8F5] mt-10" data-testid="site-footer">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
      <p className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] max-w-4xl">
        Heal the <span className="italic font-medium text-[#FBBF24]">Ayurvedic</span> way.
      </p>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
        <div>
          <Logo light />
          <p className="mt-4 text-[#FAF8F5]/80 leading-relaxed">Classical Ayurvedic oils, balms and wellness products prepared by our Vaidyas in Nagpur.</p>
        </div>
        <div>
          <p className="font-bold mb-3">Visit us</p>
          <p className="flex gap-2 text-[#FAF8F5]/80"><MapPin className="w-4 h-4 shrink-0 mt-0.5" /> Kamal Chowk, Balabhaupeth, Nagpur 440017</p>
          <p className="mt-2 text-[#FAF8F5]/80">Branches: Mankapur & Nandanvan</p>
        </div>
        <div>
          <p className="font-bold mb-3">Contact</p>
          <a href={`tel:+91${PHONE}`} data-testid="footer-phone" className="flex gap-2 text-[#FAF8F5]/80 hover:text-white"><Phone className="w-4 h-4" /> +91 {PHONE}</a>
          <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer" data-testid="footer-whatsapp" className="mt-2 flex gap-2 text-[#FAF8F5]/80 hover:text-white"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
        </div>
        <div>
          <p className="font-bold mb-3">Policies</p>
          <ul className="space-y-2">
            {POLICIES.map(([s, l]) => (
              <li key={s}><Link to={`/policy/${s}`} data-testid={`footer-${s}`} className="text-[#FAF8F5]/80 hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-14 pt-6 border-t border-white/15 text-xs text-[#FAF8F5]/70">© 2026 Utkarsh Arogya Centre, Nagpur. All rights reserved.</p>
    </div>
  </footer>
);
