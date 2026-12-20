import { useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";

export const AdminAnnouncements = () => {
  const { announcements, setAnnouncements } = useStore();
  const [text, setText] = useState(announcements.join("\n"));
  return (
    <div className="mt-4 max-w-xl bg-white rounded-2xl border border-[#E7DFD5] p-5">
      <p className="font-bold text-lg">Announcement bar</p>
      <p className="text-sm text-[#6B7280] mt-1">One message per line. Messages rotate every few seconds.</p>
      <textarea data-testid="admin-announcement-input" value={text} onChange={(e) => setText(e.target.value)}
        className="mt-4 w-full h-40 rounded-xl border border-[#E7DFD5] p-3 text-sm outline-none focus:border-[#1B4332]" />
      <button data-testid="admin-announcement-save" onClick={() => { setAnnouncements(text.split("\n").map((s) => s.trim()).filter(Boolean)); toast.success("Announcement updated"); }}
        className="mt-3 h-11 px-6 rounded-full bg-[#1B4332] text-white font-semibold">Save</button>
    </div>
  );
};
