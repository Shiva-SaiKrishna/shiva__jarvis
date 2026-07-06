"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { createClient } from "@/lib/supabase/client";
import { CreditCard, Smartphone, ShieldCheck, Lock, AlertCircle } from "lucide-react";

export default function PaymentPortalPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [method, setMethod] = useState("card");
  const [waitingForAdmin, setWaitingForAdmin] = useState(false);
  
  const [formData, setFormData] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any

  const getNumericPrice = (priceStr: string | number) => {
    return parseFloat(String(priceStr).replace(/[^\d.]/g, "")) || 0;
  };

  const subtotal = cart.reduce((acc, item) => acc + (getNumericPrice(item.price) * item.quantity), 0);
  const shipping = subtotal > 10000 ? 0 : 500;
  const total = subtotal + shipping;

  useEffect(() => {
    const init = async () => {
      const stored = sessionStorage.getItem("checkoutData");
      if (!stored || cart.length === 0) {
        router.push("/cart");
        return;
      }
      setFormData(JSON.parse(stored));

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login?redirect=/checkout");
        return;
      }
      setUser(user);
      setLoading(false);
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePaymentSuccess = async () => {
    setError("");
    setProcessing(true);

    try {
      // 2. Insert Order
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          customer_id: user.id,
          total_amount: total,
          status: "Pending", // Or "Paid" if we want to immediately mark it paid. Kept Pending per requirements to show it dynamically.
          delivery_address: `${formData.address}, ${formData.city}, ${formData.pincode}`,
          payment_method: method === "card" ? "Credit/Debit Card" : "UPI",
          latitude: formData.latitude || null,
          longitude: formData.longitude || null,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // 3. Insert Order Items
      const orderItems = cart.map((item) => {
        return {
          order_id: order.id,
          product_id: String(item.id),
          quantity: item.quantity,
          price_at_purchase: getNumericPrice(item.price),
        };
      });

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      // 3.5 Deduct Stock from Inventory
      for (const item of cart) {
        // We use string or number IDs depending on if it's a gaming setup or standard product
        const { data: productData, error: productError } = await supabase
          .from("products")
          .select("stock")
          .eq("id", item.id)
          .single();
        
        if (!productError && productData) {
          const currentStock = productData.stock || 0;
          const newStock = Math.max(0, currentStock - item.quantity); // Prevent negative stock
          
          await supabase
            .from("products")
            .update({ stock: newStock })
            .eq("id", item.id);
        }
      }

      // 4. Update user address if provided
      if (formData.address) {
        await supabase.from("customers").upsert({
          id: user.id,
          name: formData.name,
          email: formData.email,
          address: `${formData.address}, ${formData.city}, ${formData.pincode}`,
        });
      }

      // 5. Success Routing or WhatsApp Flow
      if (method === "upi") {
        // Open WhatsApp in new tab
        const origin = window.location.origin;
        const waMessage = encodeURIComponent(`Hello! I just paid ₹${total.toLocaleString("en-IN")} via PhonePe for Order ID: ${order.id}. Here is my screenshot.\n\n✅ Admin Approve Link:\n${origin}/admin/orders?approve=${order.id}`);
        window.open(`https://wa.me/916305620529?text=${waMessage}`, "_blank");
        
        // Wait for Admin
        setWaitingForAdmin(true);
        setProcessing(false);

        // Listen for Admin Approval in Supabase
        const channel = supabase
          .channel(`order-updates-${order.id}`)
          .on(
            "postgres_changes",
            { event: "UPDATE", schema: "public", table: "orders", filter: `id=eq.${order.id}` },
            async (payload) => {
              if (payload.new.status === "Processing" || payload.new.status === "Paid") {
                // Send confirmation email
                await fetch("/api/email", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    type: "order_confirmation",
                    email: formData.email,
                    orderId: order.id,
                    customerName: formData.name,
                    items: cart,
                    totalAmount: total
                  }),
                }).catch(e => console.error("Failed to send email", e));

                sessionStorage.removeItem("checkoutData");
                clearCart();
                supabase.removeChannel(channel);
                router.push(`/checkout/success?order_id=${order.id}`);
              }
            }
          )
          .subscribe();
      } else {
        // Send confirmation email immediately for card (mock)
        await fetch("/api/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "order_confirmation",
            email: formData.email,
            orderId: order.id,
            customerName: formData.name,
            items: cart,
            totalAmount: total
          }),
        }).catch(e => console.error("Failed to send email", e));

        // Direct success for card
        sessionStorage.removeItem("checkoutData");
        clearCart();
        router.push(`/checkout/success?order_id=${order.id}`);
      }

    } catch (err: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) {
      console.error("Payment Processing Error:", err);
      router.push("/checkout/failure");
      setProcessing(false);
    }
  };

  const handlePaymentFailure = () => {
    router.push("/checkout/failure");
  };

  if (loading) return <div className="min-h-screen bg-[#121212] flex items-center justify-center text-[var(--color-gold)] font-bold uppercase tracking-widest text-xs">Initializing Secure Gateway...</div>;

  if (waitingForAdmin) return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center text-white font-source-sans px-6 text-center">
      <Smartphone className="w-16 h-16 text-[var(--color-gold)] mb-6 animate-pulse" />
      <h1 className="text-3xl font-playfair font-bold mb-4">Waiting for Payment Verification...</h1>
      <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
        Please share your payment screenshot on the WhatsApp chat that just opened. 
        Once our admin verifies the payment, this page will automatically update and redirect you.
      </p>
      <div className="mt-8 flex gap-2">
        <span className="w-2 h-2 bg-[var(--color-gold)] rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-[var(--color-gold)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
        <span className="w-2 h-2 bg-[var(--color-gold)] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
      </div>
    </div>
  );

  return (
    <div className="bg-[#121212] min-h-screen pt-24 pb-20 text-white font-source-sans">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <ShieldCheck className="w-12 h-12 text-[var(--color-gold)] mx-auto mb-4" />
          <h1 className="text-3xl font-playfair font-bold">Secure Payment Portal</h1>
          <p className="text-gray-400 text-sm mt-2">Complete your transaction securely.</p>
        </div>

        <div className="bg-[#1A1A1A] border border-white/10 p-8 shadow-2xl rounded-sm">
          <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
            <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Amount to Pay</span>
            <span className="text-3xl font-playfair font-bold text-[var(--color-gold)]">₹{total.toLocaleString("en-IN")}</span>
          </div>

          <div className="space-y-4 mb-8">
            <label 
              className={`flex items-center gap-4 p-4 border rounded-sm cursor-pointer transition-colors ${method === 'card' ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/5' : 'border-white/10 hover:border-white/20'}`}
            >
              <input type="radio" name="method" value="card" checked={method === 'card'} onChange={(e) => setMethod(e.target.value)} className="hidden" />
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${method === 'card' ? 'border-[var(--color-gold)]' : 'border-gray-500'}`}>
                {method === 'card' && <div className="w-2.5 h-2.5 bg-[var(--color-gold)] rounded-full"></div>}
              </div>
              <CreditCard className={`w-6 h-6 ${method === 'card' ? 'text-[var(--color-gold)]' : 'text-gray-400'}`} />
              <div>
                <p className="font-bold text-white">Credit / Debit Card</p>
                <p className="text-xs text-gray-500">Visa, Mastercard, RuPay, Maestro</p>
              </div>
            </label>

            <label 
              className={`flex items-center gap-4 p-4 border rounded-sm cursor-pointer transition-colors ${method === 'upi' ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/5' : 'border-white/10 hover:border-white/20'}`}
            >
              <input type="radio" name="method" value="upi" checked={method === 'upi'} onChange={(e) => setMethod(e.target.value)} className="hidden" />
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${method === 'upi' ? 'border-[var(--color-gold)]' : 'border-gray-500'}`}>
                {method === 'upi' && <div className="w-2.5 h-2.5 bg-[var(--color-gold)] rounded-full"></div>}
              </div>
              <Smartphone className={`w-6 h-6 ${method === 'upi' ? 'text-[var(--color-gold)]' : 'text-gray-400'}`} />
              <div>
                <p className="font-bold text-white">UPI (Google Pay, PhonePe, Paytm)</p>
                <p className="text-xs text-gray-500">Scan QR or enter UPI ID</p>
              </div>
            </label>
          </div>

          {method === 'card' && (
            <div className="space-y-4 mb-8 bg-[#121212] p-6 border border-white/5 rounded-sm">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Card Number</label>
                <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-transparent border-b border-white/10 pb-2 text-white outline-none focus:border-[var(--color-gold)] font-mono" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">Expiry (MM/YY)</label>
                  <input type="text" placeholder="MM/YY" className="w-full bg-transparent border-b border-white/10 pb-2 text-white outline-none focus:border-[var(--color-gold)] font-mono" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-bold uppercase tracking-widest">CVV</label>
                  <input type="password" placeholder="***" className="w-full bg-transparent border-b border-white/10 pb-2 text-white outline-none focus:border-[var(--color-gold)] font-mono" />
                </div>
              </div>
            </div>
          )}

          {method === 'upi' && (
            <div className="mb-8 bg-[#121212] p-6 border border-white/5 rounded-sm flex flex-col items-center justify-center">
              <div className="w-48 h-56 bg-white p-0 rounded-sm mb-4 relative overflow-hidden flex items-center justify-center">
                <Image src="/phonepe-qr.jpg" alt="PhonePe QR Code" fill className="object-cover object-center scale-110" />
              </div>
              <p className="text-xs text-[var(--color-gold)] font-bold uppercase tracking-widest text-center">Scan to Pay via PhonePe or any UPI App</p>
            </div>
          )}

          {error && <p className="text-red-400 text-sm font-bold mb-4 flex items-center justify-center gap-2"><AlertCircle className="w-4 h-4" /> {error}</p>}

          <div className="flex flex-col gap-4 mt-8">
            <button
              onClick={handlePaymentSuccess}
              disabled={processing}
              className="w-full py-4 flex items-center justify-center gap-2 bg-[var(--color-gold)] text-[#121212] font-bold uppercase tracking-widest text-sm transition-colors hover:bg-white disabled:opacity-50 rounded-sm"
            >
              {processing ? "Processing..." : (
                method === 'upi' 
                  ? <><Smartphone className="w-4 h-4" /> Confirm Payment & Share Screenshot</>
                  : <><Lock className="w-4 h-4" /> Pay ₹{total.toLocaleString("en-IN")}</>
              )}
            </button>
            <button
              onClick={handlePaymentFailure}
              disabled={processing}
              className="w-full py-3 flex items-center justify-center gap-2 bg-transparent text-gray-500 border border-transparent hover:border-red-500/30 hover:text-red-400 transition-colors rounded-sm text-xs uppercase tracking-widest font-bold"
            >
              Simulate Payment Failure
            </button>
          </div>

          <p className="text-center text-[10px] text-gray-600 mt-6 uppercase tracking-widest font-bold">Payments are secured with 256-bit encryption</p>
        </div>
      </div>
    </div>
  );
}
