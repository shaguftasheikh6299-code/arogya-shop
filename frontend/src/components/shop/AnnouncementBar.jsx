import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/lib/store";

export const AnnouncementBar = () => {
  const { announcements } = useStore();
  const list = announcements?.length ? announcements : [""];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % list.length), 3500);
    return () => clearInterval(t);
  }, [list.length]);
  return (
    <div data-testid="announcement-bar" className="bg-[#1B4332] text-[#FAF8F5] text-xs sm:text-[13px] font-medium h-9 overflow-hidden relative">
      <AnimatePresence initial={false}>
        <motion.p
          key={i}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center px-4 text-center"
          data-testid="announcement-text"
        >
          {list[i % list.length]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};
