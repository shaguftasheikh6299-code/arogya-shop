import React, { useState } from "react";
import { createPortal } from "react-dom";
import { X, Search, PackageCheck, Clock, Truck, CheckCircle2 } from "lucide-react";
import { useStore, inr } from "@/lib/store";

export default function TrackOrderModal({ open, onClose }) {
  const { orders } = useStore();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  if (!open) return null;

  const q = query.trim().toLowerCase().replace(/\s+/g, "");
  const matched = searched && q
    ? orders.filter(
        (o) =>
          (o.id || "").toLowerCase().includes(q) ||
          (o.phone || "").replace(/\D/g, "").includes(q.replace(/\D/g, "") || "___")
      )
    : [];

  const getBadge = (status) => {
    const s = (status || "Pending").toLowerCase();
    if (s.includes("deliver")) return { cls: "bg-green-100 text-green-800", icon: CheckCircle2 };
    if (s.includes("ship") || s.includes("dispatch")) return { cls: "bg-blue-100 text-blue-800", icon: Truck };
    return { cls: "bg-amber-100 text-amber-800", icon: Clock };
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2 font-semibold text-emerald-950">
            <PackageCheck className="h-5 w-5 text-emerald-800" />
            <span>Track Your Order</span>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-gray-500 hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearched(true);
          }}
          className="mt-4 flex gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearched(false);
            }}
            placeholder="Order ID (UAC...) or Phone"
            className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-700"
          />
          <button
            type="submit"
            className="flex items-center gap-1 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
          >
            <Search className="h-4 w-4" /> Track
          </button>
        </form>

        <div className="mt-4 max-h-72 space-y-3 overflow-y-auto">
          {!searched && (
            <p className="text-center text-xs text-gray-500">
              Enter your Order ID (e.g. UAC366009) or 10-digit phone number to see live status.
            </p>
          )}
          {searched && matched.length === 0 && (
            <p className="rounded-xl bg-gray-50 p-3 text-center text-sm text-gray-600">
              No order found for "{query}". Please check your Order ID or Phone number.
            </p>
          )}
          {matched.map((o) => {
            const { cls, icon: Icon } = getBadge(o.status);
            return (
              <div key={o.id} className="rounded-xl border border-gray-200 p-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">{o.id}</span>
                  <span className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
                    <Icon className="h-3.5 w-3.5" /> {o.status || "Pending"}
                  </span>
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  {o.items?.map((i) => `${i.name} × ${i.qty}`).join(", ")}
                </div>
                <div className="mt-2 flex items-center justify-between border-t pt-2 text-xs font-medium text-gray-800">
                  <span>{o.name}</span>
                  <span>Total {inr(o.total || 0)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
}
