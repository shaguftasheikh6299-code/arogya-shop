import { useState } from "react";
import { toast } from "sonner";
import { useStore, DEFAULT_SETTINGS } from "@/lib/store";
import { uploadToCloudinary } from "@/lib/cloudinary";

export const AdminSettings = () => {
  const { siteSettings, setSiteSettings } = useStore();
  const [form, setForm] = useState({ ...DEFAULT_SETTINGS, ...siteSettings });
  const [uploading, setUploading] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleUpload = (field) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading((u) => ({ ...u, [field]: true }));
    try {
      const url = await uploadToCloudinary(file);
      setForm((f) => ({ ...f, [field]: url }));
      toast.success("Image uploaded!");
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setUploading((u) => ({ ...u, [field]: false }));
      e.target.value = "";
    }
  };

  const save = (e) => {
    e.preventDefault();
    setSiteSettings(form);
    toast.success("Site settings saved!");
  };

  const reset = () => {
    setForm(DEFAULT_SETTINGS);
    setSiteSettings(DEFAULT_SETTINGS);
    toast.success("Reset to defaults!");
  };

  const inputCls = "w-full h-11 px-4 rounded-xl border border-[#E7DFD5] bg-white text-sm outline-none focus:border-[#184332]";
  const labelCls = "block text-xs font-semibold text-[#6B7280] mb-1";
  const uploadBtnCls = "shrink-0 h-11 px-4 rounded-xl border border-[#184332] text-[#184332] text-xs font-semibold flex items-center justify-center cursor-pointer hover:bg-[#184332] hover:text-white transition";

  return (
    <form onSubmit={save} className="bg-white rounded-3xl border border-[#E7DFD5] p-6 space-y-6 mt-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#184332]">Site Settings (Full Control)</h2>
          <p className="text-xs text-[#6B7280]">Change brand name, logo, hero headlines, images, marquee & trust cards.</p>
        </div>
        <button type="button" onClick={reset} className="text-xs font-semibold text-[#6B7280] underline">
          Reset Defaults
        </button>
      </div>

      {/* Brand & Logo */}
      <div className="grid sm:grid-cols-3 gap-4 border-t border-[#E7DFD5] pt-4">
        <div>
          <label className={labelCls}>Brand Name</label>
          <input className={inputCls} value={form.brandName} onChange={set("brandName")} />
        </div>
        <div>
          <label className={labelCls}>Tagline</label>
          <input className={inputCls} value={form.tagline} onChange={set("tagline")} />
        </div>
        <div>
          <label className={labelCls}>Logo Image URL (optional)</label>
          <div className="flex gap-2">
            <input className={inputCls} placeholder="https://..." value={form.logoUrl} onChange={set("logoUrl")} />
            <label className={uploadBtnCls}>
              {uploading.logoUrl ? "..." : "Upload"}
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload("logoUrl")} />
            </label>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="space-y-3 border-t border-[#E7DFD5] pt-4">
        <h3 className="text-sm font-bold text-[#184332]">Hero Section</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Top Small Tag</label>
            <input className={inputCls} value={form.heroTag} onChange={set("heroTag")} />
          </div>
          <div>
            <label className={labelCls}>Hero Image URL (optional)</label>
            <div className="flex gap-2">
              <input className={inputCls} placeholder="https://..." value={form.heroImage} onChange={set("heroImage")} />
              <label className={uploadBtnCls}>
                {uploading.heroImage ? "..." : "Upload"}
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload("heroImage")} />
              </label>
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Headline Line 1</label>
            <input className={inputCls} value={form.heroLine1} onChange={set("heroLine1")} />
          </div>
          <div>
            <label className={labelCls}>Headline Line 2 (Accent)</label>
            <input className={inputCls} value={form.heroLine2} onChange={set("heroLine2")} />
          </div>
          <div>
            <label className={labelCls}>Headline Line 3</label>
            <input className={inputCls} value={form.heroLine3} onChange={set("heroLine3")} />
          </div>
        </div>
        <div>
          <label className={labelCls}>Hero Subtext</label>
          <textarea rows={2} className="w-full p-3 rounded-xl border border-[#E7DFD5] text-sm outline-none focus:border-[#184332]" value={form.heroSub} onChange={set("heroSub")} />
        </div>
        <div>
          <label className={labelCls}>Review / Rating Strip Text</label>
          <input className={inputCls} value={form.reviewText} onChange={set("reviewText")} />
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="border-t border-[#E7DFD5] pt-4">
        <label className={labelCls}>Sliding Marquee Herbs (comma separated)</label>
        <input className={inputCls} value={form.marqueeText} onChange={set("marqueeText")} />
      </div>

      {/* 4 Trust Cards */}
      <div className="space-y-3 border-t border-[#E7DFD5] pt-4">
        <h3 className="text-sm font-bold text-[#184332]">4 Trust / Feature Cards</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Card 1 Title</label>
            <input className={inputCls} value={form.card1Title} onChange={set("card1Title")} />
            <input className={inputCls + " mt-1"} value={form.card1Desc} onChange={set("card1Desc")} />
          </div>
          <div>
            <label className={labelCls}>Card 2 Title</label>
            <input className={inputCls} value={form.card2Title} onChange={set("card2Title")} />
            <input className={inputCls + " mt-1"} value={form.card2Desc} onChange={set("card2Desc")} />
          </div>
          <div>
            <label className={labelCls}>Card 3 Title</label>
            <input className={inputCls} value={form.card3Title} onChange={set("card3Title")} />
            <input className={inputCls + " mt-1"} value={form.card3Desc} onChange={set("card3Desc")} />
          </div>
          <div>
            <label className={labelCls}>Card 4 Title</label>
            <input className={inputCls} value={form.card4Title} onChange={set("card4Title")} />
            <input className={inputCls + " mt-1"} value={form.card4Desc} onChange={set("card4Desc")} />
          </div>
        </div>
      </div>

      <button type="submit" className="h-12 px-8 rounded-full bg-[#184332] text-white font-semibold text-sm">
        Save All Settings
      </button>
    </form>
  );
};
