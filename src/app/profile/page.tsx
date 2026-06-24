"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Mail,
  ShieldCheck,
  LogOut,
  Package,
} from "lucide-react";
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

          // Map to match the existing UI state format roughly
          const formattedOrders = (ordersData || []).map((o) => ({
            orderId: o.id.substring(0, 8),
            items: o.order_items.map((i: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
              const productName = productMap[i.product_id] || `Item ${i.product_id.substring(0, 8)}`;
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
    <div className="min-h-screen bg-[#121212] py-24 px-6 text-white relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay" style={{
        backgroundImage: 'radial-gradient(circle at 100% 0%, var(--color-gold) 0%, transparent 40%)',
        backgroundSize: '100% 100%'
      }}></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-white/5 pb-6">
          <div>
            <p className="text-[10px] font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest mb-2">
              Dashboard
            </p>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white leading-tight">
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
            <div className="bg-[#1A1A1A] border border-white/5 p-10 shadow-2xl rounded-sm text-center relative overflow-hidden">
              <div className="w-24 h-24 bg-[#121212] border border-[var(--color-gold)] flex items-center justify-center text-[var(--color-gold)] text-4xl font-playfair font-bold mx-auto mb-6 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                {(profile?.full_name || user.email).charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-playfair font-bold text-white mb-2">
                {profile?.full_name || "New Customer"}
              </h2>
              <p className="text-gray-500 text-[10px] font-inter font-bold tracking-widest uppercase truncate mb-8">
                {user.email}
              </p>

              <div className="space-y-5 pt-8 border-t border-white/5 text-left">
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-8 h-8 bg-[#121212] rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5 text-[var(--color-gold)]" />
                  </div>
                  <span className="text-[10px] font-inter font-bold uppercase tracking-widest truncate">
                    {user.email}
                  </span>
                </div>
                {profile?.phone && (
                  <div className="flex items-center gap-4 text-gray-400">
                    <div className="w-8 h-8 bg-[#121212] rounded-full flex items-center justify-center shrink-0">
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
            <div className="bg-[#1A1A1A] border border-white/5 p-10 shadow-2xl rounded-sm">
              <h3 className="text-xl font-playfair font-bold text-white mb-8 border-b border-white/5 pb-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-[var(--color-gold)]" /> Recent Orders
              </h3>

              <div className="space-y-6">
                {orders.length === 0 ? (
                  <div className="p-16 text-center text-gray-500 border border-dashed border-white/10 font-inter font-bold uppercase tracking-widest text-xs rounded-sm">
                    You haven&apos;t placed any orders yet
                  </div>
                ) : (
                  orders.map((order, idx) => (
                    <div
                      key={idx}
                      className="p-8 bg-[#121212] border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between group hover:border-[var(--color-gold)] transition-colors gap-6 rounded-sm shadow-xl"
                    >
                      <div className="flex flex-col gap-4">
                        <p className="text-[10px] font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest">
                          Order {order.orderId} •{" "}
                          <span className="text-gray-500">{new Date(order.date).toLocaleDateString()}</span>
                        </p>
                        {order.items.map((item: any, iIdx: number) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                          <div key={iIdx} className="flex items-center gap-5">
                            <div className="w-16 h-16 bg-[#1A1A1A] flex items-center justify-center shrink-0 rounded-sm p-2">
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
                  ))
                )}
              </div>
            </div>

            <div className="bg-[#1A1A1A] border border-white/5 p-10 shadow-2xl rounded-sm">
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
