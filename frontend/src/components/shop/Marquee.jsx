import { useStore } from "@/lib/store";

const FALLBACK = ["Ashwagandha", "Bhringraj", "Shallaki", "Mahanarayan", "Haridra", "Kumkumadi", "Nirgundi", "Brahmi"];

export const Marquee = () => {
  const { siteSettings } = useStore();
  const list = siteSettings?.marqueeText
    ? siteSettings.marqueeText.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
  const WORDS = list.length > 0 ? list : FALLBACK;

  return (
    <div data-testid="editorial-marquee" className="bg-[#1B4332] text-[#FAF8F5] py-6 overflow-hidden border-y border-[#143225]">
      <div className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {WORDS.map((w, i) => (
              <span key={w + k + i} className="flex items-center text-3xl sm:text-5xl font-extrabold tracking-tight px-6 sm:px-10">
                <span className={i % 2 ? "italic text-[#F59E0B] font-medium" : ""}>{w}</span>
                <span className="ml-12 sm:ml-20 w-2.5 h-2.5 rounded-full bg-[#D97706]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
