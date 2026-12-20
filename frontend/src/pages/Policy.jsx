import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const C = "Utkarsh Arogya Centre, Kamal Chowk, Balabhaupeth, Nagpur 440017 · Phone/WhatsApp: +91 8007309900";

const PAGES = {
  "privacy-policy": {
    t: "Privacy Policy",
    s: [
      ["Information we collect", "When you place an order we collect your name, phone number, shipping address and pincode. We do not store card or UPI details; online payments are processed securely by our payment partner (Razorpay)."],
      ["How we use it", "Your details are used only to process and deliver your order, send order updates and respond to your queries. We never sell or rent your personal information."],
      ["Data sharing", "We share delivery details only with our courier partners and payment details only with our payment gateway, as required to complete your order."],
      ["Your rights", "You may request access, correction or deletion of your data by contacting us."],
    ],
  },
  "terms-and-conditions": {
    t: "Terms & Conditions",
    s: [
      ["General", "By using this website and placing an order you agree to these terms. Utkarsh Arogya Centre reserves the right to update them at any time."],
      ["Products", "Our products are Ayurvedic formulations. Results vary from person to person. They are not a substitute for professional medical advice. Pregnant women, children and people with medical conditions should consult a doctor before use."],
      ["Pricing", "All prices are in Indian Rupees (₹) and inclusive of applicable taxes. Prices and offers may change without notice."],
      ["Orders", "We may cancel an order in case of stock unavailability, pricing errors or suspected fraud; any amount paid will be refunded in full."],
      ["Jurisdiction", "These terms are governed by the laws of India, with courts in Nagpur, Maharashtra having jurisdiction."],
    ],
  },
  "shipping-policy": {
    t: "Shipping Policy",
    s: [
      ["Dispatch", "Orders are dispatched from Nagpur within 1–2 business days."],
      ["Delivery time", "Delivery usually takes 2–4 days within Maharashtra and 4–7 business days for the rest of India."],
      ["Shipping charges", "Free shipping on orders above ₹499. A flat ₹49 shipping fee applies to orders below ₹499."],
      ["Cash on Delivery", "COD is available on most pincodes across India."],
    ],
  },
  "refund-policy": {
    t: "Refund & Cancellation Policy",
    s: [
      ["Cancellation", "Orders can be cancelled before dispatch by calling or WhatsApping us at +91 8007309900."],
      ["Returns", "As these are personal-care products, we accept returns only for damaged, leaking or wrong items reported within 48 hours of delivery with photos/unboxing video."],
      ["Refunds", "Approved refunds are processed to the original payment method within 5–7 business days. COD refunds are made via UPI or bank transfer."],
    ],
  },
};

export default function Policy() {
  const { slug } = useParams();
  const p = PAGES[slug];
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!p) return <div className="max-w-3xl mx-auto px-4 py-24">Page not found. <Link to="/" className="underline">Go home</Link></div>;
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-24" data-testid={`policy-page-${slug}`}>
      <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#D97706]">Policies</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1B4332]">{p.t}</h1>
      <p className="mt-3 text-sm text-[#6B7280]">Last updated: December 2026</p>
      <div className="mt-10 space-y-8">
        {p.s.map(([h, b]) => (
          <section key={h}>
            <h2 className="text-lg font-bold text-[#1F2937]">{h}</h2>
            <p className="mt-2 text-[#4B5563] leading-relaxed">{b}</p>
          </section>
        ))}
        <section>
          <h2 className="text-lg font-bold text-[#1F2937]">Contact</h2>
          <p className="mt-2 text-[#4B5563]">{C}</p>
        </section>
      </div>
    </main>
  );
}
