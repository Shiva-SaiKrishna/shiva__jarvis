"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Package,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
  } = useCart();
  
  const router = useRouter();
  const [user, setUser] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [orders, setOrders] = useState<any[]>([]); // eslint-disable-line @typescript-eslint/no-explicit-any
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) return;
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
        // Fetch user's recent orders for the empty state
        const { data: ordersData } = await supabase
          .from("orders")
          .select("*, order_items(*)")
          .eq("customer_id", user.id)
          .order("created_at", { ascending: false });

        const { data: productsData } = await supabase
          .from("products")
          .select("id, name");
          
        const productMap: Record<string, string> = {};
        if (productsData) {
          productsData.forEach(p => {
            productMap[p.id] = p.name;
          });
        }

        const formattedOrders = (ordersData || []).map((o) => ({
          orderId: o.id.substring(0, 8),
          items: o.order_items.map((i: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
            const productName = productMap[i.product_id] || `Item ${i.product_id.substring(0, 8)}`;
            let img = "/ease-1000.png";
            if (productName.toLowerCase().includes("inx")) img = "/inx-4000.png";
            else if (productName.toLowerCase().includes("laserjet")) img = "/hp_laserjet_m126nw.png";
            else if (productName.toLowerCase().includes("camera")) img = "/cpplus_dome_camera.png";
            else if (productName.toLowerCase().includes("laptop")) img = "/cat_laptops.png";
            
            return {
              name: productName,
              quantity: i.quantity,
              price: i.price_at_purchase,
              image: img
            };
          }),
          total: `₹${o.total_amount}`,
          date: o.created_at,
        }));
        setOrders(formattedOrders);
      }
    };
    checkUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCheckoutClick = () => {
    if (!user) {
      alert("Please login to place an order");
      router.push("/login?redirect=/checkout");
      return;
    }
    router.push("/checkout");
  };

  const getNumericPrice = (priceStr: string | number) => {
    return parseFloat(String(priceStr).replace(/[^\d.]/g, "")) || 0;
  };

  const subtotal = cart.reduce((acc, item) => acc + (getNumericPrice(item.price) * item.quantity), 0);
  const hasCallForPriceItems = cart.some(item => getNumericPrice(item.price) === 0);
  const shippingEstimate = hasCallForPriceItems ? 0 : 700;
  const finalTotal = subtotal + shippingEstimate;

  if (cart.length === 0) {
    return (
      <div className="relative min-h-screen pt-24 pb-20 text-white overflow-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Image
            src="/images/categories-bg.png"
            alt="Background"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#121212]/80 via-[#121212]/30 to-[#121212]/80 z-10" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <p className="text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-4">
            Home / Shopping Cart
          </p>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-12 drop-shadow-lg">
            Your Cart
          </h1>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-16 flex flex-col items-center justify-center text-center rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            <div className="w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center mb-8 shadow-inner">
              <ShoppingBag className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-playfair font-bold text-white mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-400 mb-10 max-w-md font-source-sans">
              Looks like you haven&apos;t added anything yet. Explore our top-tier IT products and find the perfect gear for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                href="/products"
                className="px-8 py-4 flex items-center justify-center gap-3 bg-[var(--color-gold)] text-[#121212] font-inter text-xs font-bold uppercase tracking-widest transition-colors hover:bg-white rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.15)]"
              >
                <ArrowLeft className="w-4 h-4" /> Return To Shop
              </Link>
              
              {user && orders.length > 0 && (
                <Link
                  href="/profile"
                  className="px-8 py-4 flex items-center justify-center gap-3 bg-transparent border border-white/20 text-white font-inter text-xs font-bold uppercase tracking-widest hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-sm"
                >
                  <Package className="w-4 h-4" /> View Past Orders
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-24 pb-20 text-white overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/images/categories-bg.png"
          alt="Background"
          fill
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#121212]/80 via-[#121212]/30 to-[#121212]/80 z-10" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <p className="text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-4">
          Home / Shopping Cart
        </p>
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-12 drop-shadow-lg">
          Your Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items List */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b border-white/20 bg-white/5 text-[10px] font-inter font-bold text-gray-300 uppercase tracking-widest">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="divide-y divide-white/20">
                {cart.map((item, index) => {
                  const itemPrice = getNumericPrice(item.price);
                  return (
                    <motion.div layout key={`${item.id}-${index}`} className="p-6 flex flex-col md:grid md:grid-cols-12 gap-6 items-center group bg-transparent hover:bg-white/10 transition-colors">
                      <div className="col-span-6 flex items-center gap-6 w-full">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-400 transition-colors p-2 shrink-0"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <div className="w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 relative rounded-lg p-4 shadow-inner">
                          <Image src={item.image} alt={item.name} fill className="object-contain p-2 filter drop-shadow-md" />
                        </div>
                        <Link href={`/products/${item.id}`} className="font-playfair font-bold text-lg text-white hover:text-[var(--color-gold)] transition-colors line-clamp-2">
                          {item.name}
                        </Link>
                      </div>

                      <div className="col-span-2 text-center w-full md:w-auto flex justify-between md:block text-sm font-source-sans text-gray-300">
                        <span className="md:hidden text-gray-500">Price:</span>
                        {itemPrice > 0 ? `₹${itemPrice.toLocaleString("en-IN")}` : "Call for Price"}
                      </div>

                      <div className="col-span-2 text-center w-full md:w-auto flex justify-between md:justify-center items-center">
                        <span className="md:hidden text-gray-500 text-sm">Quantity:</span>
                        <div className="flex items-center border border-white/10 rounded-sm overflow-hidden bg-[#121212]">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-3 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-10 text-center text-sm font-inter font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-3 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="col-span-2 text-right w-full md:w-auto flex justify-between md:block font-playfair text-lg font-bold text-[var(--color-gold)]">
                        <span className="md:hidden text-gray-500 font-inter text-xs uppercase tracking-widest mt-1">Total:</span>
                        {itemPrice > 0 ? `₹${(itemPrice * item.quantity).toLocaleString("en-IN")}` : "TBD"}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            
            <div className="mt-8 flex items-center justify-between">
              <Link href="/products" className="text-xs font-inter font-bold text-gray-400 hover:text-white flex items-center gap-2 uppercase tracking-widest transition-colors">
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </Link>
              <div className="flex items-center gap-2 text-xs font-inter text-gray-500 tracking-widest uppercase">
                <ShieldCheck className="w-4 h-4 text-[var(--color-gold)]" /> Secure Checkout
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-8 sticky top-32 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-playfair font-bold text-white mb-8 border-b border-white/20 pb-4 drop-shadow-md">
                Order Summary
              </h3>

              <div className="space-y-6 mb-8 text-sm font-source-sans">
                <div className="flex justify-between items-center text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">
                    {subtotal > 0 ? `₹${subtotal.toLocaleString("en-IN")}` : hasCallForPriceItems ? "TBD" : "₹0"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span>Estimated Shipping</span>
                  {hasCallForPriceItems && subtotal === 0 ? (
                    <span className="font-bold text-white">TBD</span>
                  ) : shippingEstimate === 0 ? (
                    <span className="font-bold text-green-400 tracking-widest uppercase text-xs">Free</span>
                  ) : (
                    <span className="font-bold text-white">₹{shippingEstimate.toLocaleString("en-IN")}</span>
                  )}
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 mb-10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-inter font-bold text-gray-300 uppercase tracking-widest">Total</span>
                  <span className="text-3xl font-playfair font-bold text-[var(--color-gold)]">
                    {finalTotal > 0 ? `₹${finalTotal.toLocaleString("en-IN")}` : hasCallForPriceItems ? "TBD" : "₹0"}
                  </span>
                </div>
                <p className="text-[10px] font-inter text-gray-500 text-right uppercase tracking-widest">
                  {hasCallForPriceItems && subtotal === 0 ? "Final quote will be provided by sales" : "Tax included where applicable"}
                </p>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full py-5 px-6 flex items-center justify-center gap-3 bg-[var(--color-gold)] text-[#121212] font-inter text-xs font-bold uppercase tracking-widest transition-colors hover:bg-white rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.15)]"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-8 flex flex-col gap-4">
                <a
                  href="https://wa.me/919440502488"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-3 text-[10px] font-inter font-bold text-green-400 hover:text-white uppercase tracking-widest p-4 bg-[#121212] border border-white/5 rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Need Help? WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
