import { Link } from "react-router-dom";
import { useStore } from "@/lib/store";

export const LogoMark = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="#1B4332" />
    <path d="M32 12c10 9 14 17 14 25a14 14 0 0 1-28 0c0-8 4-16 14-25z" fill="#FAF8F5" />
    <path d="M32 22v30M32 34l-7-6M32 42l8-7" stroke="#1B4332" strokeWidth="3" strokeLinecap="round" fill="none" />
    <circle cx="46" cy="16" r="5" fill="#D97706" />
  </svg>
);

export const Logo = ({ light = false }) => {
  const { siteSettings } = useStore();
  return (
    <Link to="/" data-testid="brand-logo" className="flex items-center gap-2.5 shrink-0">
      {siteSettings?.logoUrl ? (
        <img src={siteSettings.logoUrl} alt={siteSettings.brandName} className="w-9 h-9 rounded-xl object-cover" />
      ) : (
        <LogoMark />
      )}
      <span className="leading-none">
        <span className={`block font-extrabold tracking-tight text-[15px] ${light ? "text-[#FAF8F5]" : "text-[#1B4332]"}`}>
          {siteSettings?.brandName || "Utkarsh Arogya"}
        </span>
        <span className={`block text-[10px] uppercase tracking-[0.28em] mt-1 ${light ? "text-[#FAF8F5]/70" : "text-[#D97706]"}`}>
          {siteSettings?.tagline || "Centre · Nagpur"}
        </span>
      </span>
    </Link>
  );
};
