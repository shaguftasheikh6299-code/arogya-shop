import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Plus } from "lucide-react";
import { useStore, inr } from "@/lib/store";
import { CATEGORIES } from "@/data/products";
import { uploadToCloudinary } from "@/lib/cloudinary";

const BLANK = { name: "", category: "Pain Relief", tag: "", price: "", mrp: "", stock: "", image: "" };
const inp = "h-11 rounded-xl border border-[#E7DFD5] bg-white px-3 text-sm outline-none focus:border-[#184332] w-full";
const uploadBtnCls = "shrink-0 h-11 px-4 rounded-xl border border-[#184332] text-[#184332] text-xs font-semibold flex items-center justify-center cursor-pointer hover:bg-[#184332] hover:text-white transition";

export const AdminProducts = () => {
  const { products, setProducts } = useStore();
  const [f, setF] = useState(BLANK);
  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setF((prev) => ({ ...prev, image: url }));
      toast.success("Image uploaded!");
    } catch (err) {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const save = (e) => {
    e.preventDefault();
    const data = { ...f, price: Number(f.price), mrp: Number(f.mrp), stock: Number(f.stock) };
    if (editId) {
      setProducts((ps) => ps.map((p) => (p.id === editId ? { ...p, ...data, images: [data.image, ...(p.images || []).filter((x) => x !== p.image)] } : p)));
      toast.success("Product updated");
    } else {
      setProducts((ps) => [...ps, {
        ...data, id: "p" + Date.now(), tag: data.tag || data.category, rating: 4.5, reviews: 0, bestseller: false,
        images: [data.image], desc: "", ingredients: [], howTo: "Use as directed by your Vaidya.", benefits: [data.tag || data.category],
      }]);
      toast.success("Product added");
    }
    setF(BLANK);
    setEditId(null);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 mt-4">
      <form onSubmit={save} data-testid="admin-product-form" className="bg-white rounded-2xl border border-[#E7DFD5] p-5 space-y-3 h-fit">
        <p className="font-bold text-lg">{editId ? "Edit product" : "Add product"}</p>
        <input required data-testid="admin-product-name" placeholder="Name" value={f.name} onChange={set("name")} className={inp} />
        <select data-testid="admin-product-category" value={f.category} onChange={set("category")} className={inp}>
          {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
        </select>
        <input data-testid="admin-product-tag" placeholder="Benefit tag (2 words)" value={f.tag} onChange={set("tag")} className={inp} />
        <div className="grid grid-cols-3 gap-2">
          <input required type="number" min="0" data-testid="admin-product-price" placeholder="Price" value={f.price} onChange={set("price")} className={inp} />
          <input required type="number" min="0" data-testid="admin-product-mrp" placeholder="MRP" value={f.mrp} onChange={set("mrp")} className={inp} />
          <input required type="number" min="0" data-testid="admin-product-stock" placeholder="Stock" value={f.stock} onChange={set("stock")} className={inp} />
        </div>
        <div className="flex gap-2">
          <input required data-testid="admin-product-image" placeholder="Image URL" value={f.image} onChange={set("image")} className={inp} />
          <label className={uploadBtnCls}>
            {uploading ? "..." : "Upload"}
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
        </div>
        <div className="flex gap-2">
          <button data-testid="admin-product-save" className="flex-1 h-11 rounded-full bg-[#184332] text-white font-semibold flex items-center justify-center gap-1.5"><Plus className="w-4 h-4" />{editId ? "Save changes" : "Add product"}</button>
          {editId && <button type="button" onClick={() => { setEditId(null); setF(BLANK); }} className="h-11 px-4 rounded-full border border-[#E7DFD5] text-sm">Cancel</button>}
        </div>
      </form>
      <div className="lg:col-span-2 space-y-3" data-testid="admin-product-list">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 bg-white rounded-2xl border border-[#E7DFD5] p-3" data-testid={`admin-product-row-${p.id}`}>
            <img src={p.image} alt="" className="w-14 h-14 rounded-xl object-cover bg-[#F4EFEA]" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{p.name}</p>
              <p className="text-xs text-[#6B7280]">{p.category} · {inr(p.price)} / MRP {inr(p.mrp)} · Stock {p.stock}</p>
            </div>
            <button data-testid={`admin-edit-${p.id}`} onClick={() => { setEditId(p.id); setF({ name: p.name, category: p.category, tag: p.tag || "", price: p.price, mrp: p.mrp, stock: p.stock, image: p.image }); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-9 h-9 rounded-full border border-[#E7DFD5] flex items-center justify-center hover:bg-[#F4EFEA]"><Pencil className="w-4 h-4" /></button>
            <button data-testid={`admin-delete-${p.id}`} onClick={() => { if (window.confirm(`Delete ${p.name}?`)) { setProducts((ps) => ps.filter((x) => x.id !== p.id)); toast.success("Deleted"); } }} className="w-9 h-9 rounded-full border border-[#E7DFD5] flex items-center justify-center hover:bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
};
