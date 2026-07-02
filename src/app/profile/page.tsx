"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Mail,
  ShieldCheck,
  LogOut,
  Package,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [profile, setProfile] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [orders, setOrders] = useState<any[]>([]); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) {
        setLoading(false);
        router.push("/login");
        return;
      }

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          setUser(user);
          const { data: profileData } = await supabase
            .from("customers")
            .select("*")
            .eq("id", user.id)
            .single();
          setProfile(profileData);

          // Load real orders from Supabase
          const { data: ordersData } = await supabase
            .from("orders")
            .select("*, order_items(*)")
            .eq("customer_id", user.id)
            .order("created_at", { ascending: false });

          // Fetch all products to map names
          const { data: productsData } = await supabase
            .from("products")
            .select("id, name");
            
          const productMap: Record<string, string> = {};
          if (productsData) {
            productsData.forEach(p => {
              productMap[p.id] = p.name;
            });
          }

          // Fallback map for mock test items and Custom Builder components that aren't in the DB
          const fallbackMockMap: Record<string, string> = {
            "22222222": "Custom PC Build (Tier 2)",
            "00000000": "Custom PC Build (Tier 1)",
            "11111111": "Gaming Accessory Bundle",
            "mb-mock-1": "ASUS ROG STRIX Z790-F Gaming",
            "mb-mock-2": "GIGABYTE X670E AORUS MASTER",
            "mb-mock-3": "MSI MEG Z790 GODLIKE",
            "cpu-mock-1": "Intel Core i9-14900K",
            "cpu-mock-2": "AMD Ryzen 9 7950X3D",
            "cpu-mock-3": "Intel Core i7-14700K",
            "gpu-mock-1": "NVIDIA GeForce RTX 4090",
            "gpu-mock-2": "AMD Radeon RX 7900 XTX",
            "gpu-mock-3": "NVIDIA GeForce RTX 4080",
            "ram-mock-1": "Corsair Dominator Platinum 64GB DDR5",
            "ram-mock-2": "G.Skill Trident Z5 RGB 32GB DDR5",
            "mon-mock-1": "Alienware 34 Curved QD-OLED",
            "mon-mock-2": "ASUS ROG Swift 27",
            "kb-mock-1": "Wooting 60HE",
            "kb-mock-2": "Corsair K100 RGB",
            "kb-mock-3": "Logitech G915 TKL",
            "mouse-mock-1": "Finalmouse Starlight Pro",
            "mouse-mock-2": "Logitech G Pro X Superlight 2",
            "mouse-mock-3": "Razer DeathAdder V3 Pro",
          };

          // Map to match the existing UI state format roughly
          const formattedOrders = (ordersData || []).map((o) => ({
            orderId: o.id.substring(0, 8),
            items: o.order_items.map((i: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
              const pid = i.product_id ? String(i.product_id).trim() : "";
              
              // Handle known dummy IDs even if they are embedded in a longer string
              let productName = productMap[pid];
              if (!productName) {
                if (pid.includes("22222222")) productName = "Custom PC Build (Tier 2)";
                else if (pid.includes("00000000")) productName = "Custom PC Build (Tier 1)";
                else if (pid.includes("11111111")) productName = "Gaming Accessory Bundle";
                else productName = fallbackMockMap[pid];
              }

              if (!productName) {
                if (pid.startsWith("custom-build-")) {
                  productName = "Custom PC Ecosystem Build";
                } else {
                  productName = "Custom PC Component";
                }
              }
              let img = "/ease-1000.png"; // Default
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
            status: o.status,
            userEmail: user.email,
          }));
          setOrders(formattedOrders);
        } else {
          router.push("/login");
        }
      } catch (err) {
        console.error(err);
        router.push("/login");
      }
      setLoading(false);
    };

    checkUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    router.push("/");
    router.refresh();
  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#121212] text-white font-inter text-xs font-bold uppercase tracking-widest">
        Loading Profile...
      </div>
    );
  if (!user) return null;

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 text-white overflow-hidden">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/images/categories-bg.png"
          alt="Background"
          fill
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#121212]/80 via-[#121212]/30 to-[#121212]/80 z-10" />
      </div>

      <div className="absolute inset-0 z-10 opacity-20 pointer-events-none mix-blend-overlay" style={{
        backgroundImage: 'radial-gradient(circle at 100% 0%, var(--color-gold) 0%, transparent 40%)',
        backgroundSize: '100% 100%'
      }}></div>

      <div className="max-w-5xl mx-auto relative z-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-white/20 pb-6">
          <div>
            <p className="text-[10px] font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest mb-2 drop-shadow-md">
              Dashboard
            </p>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white leading-tight drop-shadow-lg">
              My Account
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-500 hover:text-red-400 font-inter font-bold uppercase text-[10px] tracking-widest transition-colors mt-6 sm:mt-0 px-4 py-2 border border-white/5 hover:border-red-400/50 rounded-sm"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-2xl text-center relative overflow-hidden">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-md border border-[var(--color-gold)] flex items-center justify-center text-[var(--color-gold)] text-4xl font-playfair font-bold mx-auto mb-6 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                {(profile?.full_name || user.email).charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-playfair font-bold text-white mb-2 drop-shadow-md">
                {profile?.full_name || "New Customer"}
              </h2>
              <p className="text-gray-300 text-[10px] font-inter font-bold tracking-widest uppercase truncate mb-8 drop-shadow-sm">
                {user.email}
              </p>

              <div className="space-y-5 pt-8 border-t border-white/20 text-left">
                <div className="flex items-center gap-4 text-gray-200">
                  <div className="w-8 h-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5 text-[var(--color-gold)]" />
                  </div>
                  <span className="text-[10px] font-inter font-bold uppercase tracking-widest truncate">
                    {user.email}
                  </span>
                </div>
                {profile?.phone && (
                  <div className="flex items-center gap-4 text-gray-200">
                    <div className="w-8 h-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-gold)]" />
                    </div>
                    <span className="text-[10px] font-inter font-bold uppercase tracking-widest">
                      {profile.phone}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-2xl">
              <h3 className="text-xl font-playfair font-bold text-white mb-8 border-b border-white/5 pb-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-[var(--color-gold)]" /> Recent Orders
              </h3>

              <div className="space-y-6">
                {orders.length === 0 ? (
                  <div className="p-16 text-center text-gray-500 border border-dashed border-white/10 font-inter font-bold uppercase tracking-widest text-xs rounded-sm">
                    You haven&apos;t placed any orders yet
                  </div>
                ) : (
                  orders.map((order, idx) => {
                    const steps = ["Pending", "Processing", "Shipped", "Delivered"];
                    const currentStatus = order.status || "Pending";
                    const currentIndex = steps.findIndex(s => s.toLowerCase() === currentStatus.toLowerCase());
                    const isCancelled = currentStatus.toLowerCase() === "cancelled";

                    return (
                    <div
                      key={idx}
                      className="p-8 bg-white/5 border border-white/20 flex flex-col group hover:border-[var(--color-gold)] hover:bg-white/10 transition-all gap-8 rounded-2xl shadow-xl"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-6">
                        <div className="flex flex-col gap-4">
                          <p className="text-[10px] font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest">
                            Order {order.orderId} •{" "}
                            <span className="text-gray-500">{new Date(order.date).toLocaleDateString()}</span>
                          </p>
                          {order.items.map((item: any, iIdx: number) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                            <div key={iIdx} className="flex items-center gap-5">
                              <div className="w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 rounded-xl p-2 shadow-inner">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={item.image} alt={item.name} className="w-full h-full object-contain filter drop-shadow-md" />
                              </div>
                              <h4 className="text-base font-playfair font-bold text-white">
                                {item.name} <span className="text-gray-500 text-xs font-inter uppercase tracking-widest ml-2">(x{item.quantity})</span>
                              </h4>
                            </div>
                          ))}
                        </div>
                        <div className="text-left md:text-right w-full md:w-auto mt-2 md:mt-0 border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                          <p className="text-2xl font-playfair font-bold text-[var(--color-gold)]">
                            {order.total}
                          </p>
                          <p className={`text-[10px] font-inter font-bold uppercase tracking-widest mt-2 inline-block px-3 py-1.5 rounded-sm ${
                            order.status?.toLowerCase() === 'pending' ? 'text-yellow-400 bg-yellow-400/10' : 
                            order.status?.toLowerCase() === 'cancelled' ? 'text-red-400 bg-red-400/10' : 
                            'text-green-400 bg-green-400/10'
                          }`}>
                            {order.status || 'Completed'}
                          </p>
                        </div>
                      </div>

                      {/* Visual Order Tracker */}
                      {!isCancelled && (
                        <div className="w-full mt-4 pt-10 pb-4 border-t border-white/10 hidden sm:block">
                          <div className="relative flex items-center justify-between px-8">
                            {/* Track Background */}
                            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-white/5 rounded-full" />
                            {/* Active Track */}
                            <div 
                              className="absolute left-8 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-[var(--color-gold)] to-yellow-500 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `calc(${(Math.max(currentIndex, 0) / (steps.length - 1)) * 100}% - ${currentIndex === 0 ? 0 : 4}rem)` }}
                            />
                            
                            {steps.map((step, stepIdx) => {
                              const isCompleted = stepIdx <= currentIndex;
                              const isCurrent = stepIdx === currentIndex;
                              return (
                                <div key={step} className="relative z-10 flex flex-col items-center">
                                  <motion.div 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: stepIdx * 0.1, type: "spring", stiffness: 200 }}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border-[3px] transition-all duration-500 shadow-xl ${
                                      isCompleted 
                                        ? 'bg-[#121212] border-[var(--color-gold)] shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
                                        : 'bg-[#1a1a1a] border-white/10'
                                    } ${isCurrent ? 'ring-4 ring-[var(--color-gold)]/20 scale-110' : ''}`}
                                  >
                                    {isCompleted ? (
                                      <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)]" />
                                    ) : (
                                      <div className="w-2 h-2 rounded-full bg-white/20" />
                                    )}
                                  </motion.div>
                                  <span className={`absolute top-12 text-[10px] font-inter font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-500 ${
                                    isCurrent ? 'text-[var(--color-gold)] drop-shadow-md' : 
                                    isCompleted ? 'text-gray-300' : 'text-gray-600'
                                  }`}>
                                    {step}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )})
                )}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-2xl">
              <h3 className="text-xl font-playfair font-bold text-white mb-6 border-b border-white/5 pb-4">
                Shipping Address
              </h3>
              <p className="text-sm text-gray-400 font-source-sans leading-relaxed">
                {profile?.address ||
                  "No address saved yet. Update your profile to add a shipping address."}
              </p>
              <button className="mt-8 px-6 py-3 border border-white/20 text-white font-inter text-xs font-bold uppercase tracking-widest hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-sm inline-block">
                Edit Address
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
