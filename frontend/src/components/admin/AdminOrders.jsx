import { useStore, inr } from "@/lib/store";

const STATUSES = ["Pending", "Packed", "Shipped", "Delivered"];
const COLORS = { Pending: "bg-amber-100 text-amber-800", Packed: "bg-sky-100 text-sky-800", Shipped: "bg-violet-100 text-violet-800", Delivered: "bg-emerald-100 text-emerald-800" };

export const AdminOrders = () => {
  const { orders, setOrders } = useStore();
  if (!orders.length) return <p data-testid="admin-no-orders" className="mt-6 text-[#6B7280]">No orders yet.</p>;
  return (
    <div className="mt-4 space-y-3" data-testid="admin-orders-list">
      {orders.map((o) => (
        <div key={o.id} className="bg-white rounded-2xl border border-[#E7DFD5] p-4" data-testid={`admin-order-${o.id}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-bold">{o.id} <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${COLORS[o.status]}`}>{o.status}</span></p>
              <p className="text-xs text-[#6B7280] mt-0.5">{new Date(o.createdAt).toLocaleString("en-IN")} · {o.payment === "cod" ? "COD" : "Pay Online"}</p>
            </div>
            <select
              data-testid={`admin-order-status-${o.id}`}
              value={o.status}
              onChange={(e) => setOrders((os) => os.map((x) => (x.id === o.id ? { ...x, status: e.target.value } : x)))}
              className="h-10 rounded-xl border border-[#E7DFD5] px-3 text-sm bg-white"
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="font-semibold">{o.name} · {o.phone}</p>
              <p className="text-[#4B5563]">{o.address}, {o.pincode}</p>
            </div>
            <div className="sm:text-right">
              {o.items.map((i) => <p key={i.id} className="text-[#4B5563]">{i.name} × {i.qty}</p>)}
              <p className="font-bold mt-1">Total {inr(o.total)}{o.coupon && <span className="text-xs text-[#15803D]"> ({o.coupon})</span>}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
