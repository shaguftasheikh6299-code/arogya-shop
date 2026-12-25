import { useEffect } from "react";
import "@/App.css";
import BottomNav from "@/components/shop/BottomNav";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { StoreProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/shop/AnnouncementBar";
import { Header } from "@/components/shop/Header";
import { Footer } from "@/components/shop/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { CheckoutModal } from "@/components/shop/CheckoutModal";
import { ProductModal } from "@/components/shop/ProductModal";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import Policy from "@/pages/Policy";

const SmoothScroll = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <SmoothScroll />
        <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937]">
          <AnnouncementBar />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/policy/:slug" element={<Policy />} />
          </Routes>
          <Footer />
          <CartDrawer />
          <CheckoutModal />
          <ProductModal />
          <Toaster position="bottom-center" richColors />
        </div>
            <BottomNav />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
