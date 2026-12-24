import { useState } from "react";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AdminProducts } from "@/components/admin/AdminProducts";
import { AdminOrders } from "@/components/admin/AdminOrders";
import { AdminAnnouncements } from "@/components/admin/AdminAnnouncements";
import { AdminSettings } from "@/components/admin/AdminSettings";

const PIN = "1234";

export default function Admin() {
  const [ok, setOk] = useState(() => sessionStorage.getItem("uac_admin") === "1");
  const [pin, setPin] = useState("");

  if (!ok)
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-4">
        <form
          data-testid="admin-pin-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (pin === PIN) { sessionStorage.setItem("uac_admin", "1"); setOk(true); }
            else toast.error("Wrong PIN");
          }}
          className="w-full max-w-sm bg-white rounded-3xl border border-[#E7DFD5] p-8 text-center"
        >
          <Lock className="w-8 h-8 mx-auto text-[#1B4332]" />
          <h1 className="mt-3 text-2xl font-extrabold text-[#1B4332]">Admin Access</h1>
          <p className="text-sm text-[#6B7280] mt-1">Enter your 4-digit PIN</p>
          <input data-testid="admin-pin-input" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)}
            className="mt-6 w-full h-14 text-center text-2xl tracking-[0.6em] rounded-xl border border-[#E7DFD5] outline-none focus:border-[#1B4332]" />
          <button data-testid="admin-pin-submit" className="mt-4 w-full h-12 rounded-full bg-[#1B4332] text-white font-semibold">Unlock</button>
        </form>
      </main>
    );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" data-testid="admin-panel">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1B4332]">Admin</h1>
        <button data-testid="admin-logout" onClick={() => { sessionStorage.removeItem("uac_admin"); setOk(false); }} className="text-sm font-semibold text-[#6B7280] underline">Lock</button>
      </div>
      <Tabs defaultValue="products" className="mt-6">
        <TabsList className="bg-[#F4EFEA]">
          <TabsTrigger value="products" data-testid="admin-tab-products">Products</TabsTrigger>
          <TabsTrigger value="orders" data-testid="admin-tab-orders">Orders</TabsTrigger>
          <TabsTrigger value="announcement" data-testid="admin-tab-announcement">Announcement</TabsTrigger>
          <TabsTrigger value="settings" data-testid="admin-tab-settings">Site Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="products"><AdminProducts /></TabsContent>
        <TabsContent value="orders"><AdminOrders /></TabsContent>
        <TabsContent value="announcement"><AdminAnnouncements /></TabsContent>
        <TabsContent value="settings"><AdminSettings /></TabsContent>
      </Tabs>
    </main>
  );
}
