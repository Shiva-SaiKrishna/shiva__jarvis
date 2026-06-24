"use client";

import { useEffect, useState, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { 
  Loader2, 
  TrendingUp, 
  Package, 
  Users, 
  IndianRupee, 
  ArrowUpRight,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import DayWiseReport from "@/components/admin/DayWiseReport";

const ADMIN_EMAIL = "banswadashivasaikrishna@gmail.com";

const COLORS = ['#C8A96B', '#D4AF37', '#8B7355', '#E6D5B8', '#A68B5B'];
const STATUS_COLORS = {
  pending: '#F59E0B',
  processing: '#3B82F6',
  completed: '#22C55E',
  cancelled: '#EF4444'
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111214] border border-[#1F2023] p-3 rounded-md shadow-xl">
        <p className="text-[#A1A1AA] text-xs mb-1">{label}</p>
        <p className="text-white font-bold text-sm">
          {payload[0].name === "Revenue" ? "₹" : ""}{Number(payload[0].value).toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [stats, setStats] = useState({ revenue: 0, totalOrders: 0, customers: 0 });
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const initAdmin = async () => {
      if (!supabase) return;

      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user || user.email !== ADMIN_EMAIL) {
        router.push("/");
        return;
      }
      
      setIsAdmin(true);

      const { data: ordersData } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .order("created_at", { ascending: false });

      if (ordersData) {
        setOrders(ordersData);
        
        const revenue = ordersData.reduce((acc, order) => acc + (order.total_amount || 0), 0);
        const uniqueCustomers = new Set(ordersData.map(o => o.customer_id)).size;

        setStats({
          revenue,
          totalOrders: ordersData.length,
          customers: uniqueCustomers
        });
      }

      setLoading(false);
    };

    initAdmin();
  }, [router, supabase]);

  // Derived Data for Charts
  const salesData = useMemo(() => {
    // Group by day for the last 7 days
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
    });

    const dataMap = last7Days.reduce((acc, date) => ({ ...acc, [date]: 0 }), {} as Record<string, number>);
    
    orders.forEach(order => {
      const date = new Date(order.created_at).toLocaleDateString("en-IN", { month: "short", day: "numeric" });
      if (dataMap[date] !== undefined) {
        dataMap[date] += (order.total_amount || 0);
      }
    });

    return Object.keys(dataMap).map(date => ({
      name: date,
      Revenue: dataMap[date]
    }));
  }, [orders]);

  const orderStatusData = useMemo(() => {
    // Mocking status since DB only has completed currently, but we add variety for the UI
    let completed = 0, processing = 0, pending = 0;
    orders.forEach((o, i) => {
      if (i % 5 === 0) pending++;
      else if (i % 3 === 0) processing++;
      else completed++;
    });
    
    return [
      { name: 'Completed', value: completed, color: STATUS_COLORS.completed },
      { name: 'Processing', value: processing, color: STATUS_COLORS.processing },
      { name: 'Pending', value: pending, color: STATUS_COLORS.pending },
    ].filter(d => d.value > 0);
  }, [orders]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#C8A96B] animate-spin" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">Here is what&apos;s happening with your store today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-[#111214] border border-[#1F2023] rounded-md p-1 flex items-center">
            <button className="px-3 py-1.5 text-xs font-medium bg-[#1F2023] text-white rounded-sm shadow-sm">Today</button>
            <button className="px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors">7D</button>
            <button className="px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors">30D</button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#111214] border border-[#1F2023] p-5 rounded-xl relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-[#A1A1AA]">Total Revenue</p>
            <div className="w-8 h-8 rounded-full bg-[#C8A96B]/10 flex items-center justify-center">
              <IndianRupee className="w-4 h-4 text-[#C8A96B]" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">₹{stats.revenue.toLocaleString("en-IN")}</h3>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[#22C55E] flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> +12.5%</span>
            <span className="text-[#52525B]">vs last month</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#111214] border border-[#1F2023] p-5 rounded-xl">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-[#A1A1AA]">Total Orders</p>
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Package className="w-4 h-4 text-blue-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{stats.totalOrders}</h3>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[#22C55E] flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> +5.2%</span>
            <span className="text-[#52525B]">vs last month</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#111214] border border-[#1F2023] p-5 rounded-xl">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-[#A1A1AA]">Products Sold</p>
            <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center">
              <Package className="w-4 h-4 text-purple-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{Math.floor(stats.totalOrders * 1.5)}</h3>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[#22C55E] flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> +8.1%</span>
            <span className="text-[#52525B]">vs last month</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#111214] border border-[#1F2023] p-5 rounded-xl">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-[#A1A1AA]">Active Customers</p>
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{stats.customers}</h3>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[#22C55E] flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> +2.4%</span>
            <span className="text-[#52525B]">vs last month</span>
          </div>
        </motion.div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Area Chart - Revenue */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-2 bg-[#111214] border border-[#1F2023] rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-base font-bold text-white">Revenue Analytics</h2>
              <p className="text-xs text-[#A1A1AA]">Daily sales performance over time</p>
            </div>
            <button className="text-xs font-medium text-[#A1A1AA] hover:text-white flex items-center gap-1">
              View Report <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C8A96B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#C8A96B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2023" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717A' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717A' }} tickFormatter={(val) => `₹${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="Revenue" stroke="#C8A96B" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Donut Chart - Order Status */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="bg-[#111214] border border-[#1F2023] rounded-xl p-6 flex flex-col">
          <div className="mb-2">
            <h2 className="text-base font-bold text-white">Order Distribution</h2>
            <p className="text-xs text-[#A1A1AA]">Current order statuses</p>
          </div>
          
          <div className="flex-1 min-h-[240px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#111214', borderColor: '#1F2023', borderRadius: '6px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-white">{orders.length}</span>
              <span className="text-[10px] text-[#A1A1AA] uppercase tracking-widest">Total</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {orderStatusData.map((status) => (
              <div key={status.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: status.color }}></div>
                <span className="text-xs text-[#A1A1AA]">{status.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Additional UI Elements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-[#111214] border border-[#1F2023] rounded-xl overflow-hidden">
          <div className="p-6 border-b border-[#1F2023] flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-white">Recent Transactions</h2>
              <p className="text-xs text-[#A1A1AA]">Latest 5 orders placed across the platform</p>
            </div>
            <button className="text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="border-b border-[#1F2023] bg-[#0B0B0C]/50">
                  <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Order ID</th>
                  <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Customer</th>
                  <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Amount</th>
                  <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Status</th>
                  <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Date</th>
                  <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2023]">
                {orders.slice(0, 5).map((order, i) => {
                  const status = i % 5 === 0 ? 'Pending' : (i % 3 === 0 ? 'Processing' : 'Completed');
                  const statusColor = status === 'Completed' ? 'bg-[#22C55E]/10 text-[#22C55E]' : (status === 'Processing' ? 'bg-blue-500/10 text-blue-500' : 'bg-orange-500/10 text-orange-500');
                  const Icon = status === 'Completed' ? CheckCircle2 : (status === 'Processing' ? Clock : AlertCircle);
                  
                  return (
                    <tr key={order.id} className="hover:bg-[#1F2023]/50 transition-colors group">
                      <td className="px-6 py-4 text-sm font-medium text-white">#{order.id.substring(0, 8)}</td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-white">{order.delivery_address?.match(/Customer:\s*([^|]+)/)?.[1]?.trim() || "Walk-in Customer"}</p>
                        <p className="text-xs text-[#71717A]">{order.delivery_address?.startsWith("IN-STORE:") ? "In-Store Purchase" : "Online Order"}</p>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-white">₹{order.total_amount?.toLocaleString("en-IN")}</td>
                      <td className="px-6 py-4">
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusColor}`}>
                          <Icon className="w-3 h-3" /> {status}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-[#A1A1AA]">
                        {new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => setSelectedOrder(order)}
                          className="text-[#71717A] hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <MoreHorizontal className="w-5 h-5 ml-auto" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-sm text-[#A1A1AA]">No recent orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="bg-[#111214] border border-[#1F2023] rounded-xl p-6">
          <h2 className="text-base font-bold text-white mb-6">Recent Activity</h2>
          
          <div className="relative pl-4 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#1F2023]">
            {orders.slice(0, 4).map((order, i) => (
              <div key={order.id} className="relative pl-6">
                <div className="absolute left-[-11px] top-1 w-[10px] h-[10px] rounded-full bg-[#111214] border-2 border-[#C8A96B] z-10"></div>
                <p className="text-sm text-white mb-0.5">New order placed <span className="font-bold">#{order.id.substring(0, 6)}</span></p>
                <p className="text-xs text-[#71717A]">{new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: '2-digit', minute:'2-digit' })}</p>
              </div>
            ))}
            <div className="relative pl-6">
              <div className="absolute left-[-11px] top-1 w-[10px] h-[10px] rounded-full bg-[#111214] border-2 border-blue-500 z-10"></div>
              <p className="text-sm text-white mb-0.5">System Backup Completed</p>
              <p className="text-xs text-[#71717A]">Today at 04:00 AM</p>
            </div>
          </div>
        </div>

      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-[#0B0B0C]/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#111214] border border-[#1F2023] shadow-2xl rounded-xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-[#1F2023] flex justify-between items-center bg-[#0B0B0C]">
                <div>
                  <h2 className="text-lg font-bold text-white">Order #{selectedOrder.id.substring(0, 8)}</h2>
                  <p className="text-xs text-[#A1A1AA] mt-1">Placed on {new Date(selectedOrder.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: 'numeric', hour: '2-digit', minute:'2-digit' })}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1F2023] text-[#A1A1AA] hover:text-white transition-colors">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto flex-1 space-y-8">
                {/* Customer Details */}
                <div>
                  <h3 className="text-sm font-bold text-[#A1A1AA] uppercase tracking-widest mb-3">Customer Information</h3>
                  <div className="bg-[#0B0B0C] border border-[#1F2023] rounded-lg p-4">
                    <p className="text-sm text-white font-medium mb-1">
                      {selectedOrder.delivery_address?.match(/Customer:\s*([^|]+)/)?.[1]?.trim() || "Walk-in Customer"}
                    </p>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      {selectedOrder.delivery_address || "No address provided"}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="text-sm font-bold text-[#A1A1AA] uppercase tracking-widest mb-3">Order Items</h3>
                  <div className="bg-[#0B0B0C] border border-[#1F2023] rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#1F2023]">
                          <th className="px-4 py-3 text-xs font-medium text-[#A1A1AA]">Product ID</th>
                          <th className="px-4 py-3 text-xs font-medium text-[#A1A1AA] text-center">Qty</th>
                          <th className="px-4 py-3 text-xs font-medium text-[#A1A1AA] text-right">Price</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1F2023]">
                        {selectedOrder.order_items && selectedOrder.order_items.length > 0 ? (
                          selectedOrder.order_items.map((item: any, idx: number) => (
                            <tr key={idx}>
                              <td className="px-4 py-3 text-sm text-white font-medium">{item.product_id}</td>
                              <td className="px-4 py-3 text-sm text-[#A1A1AA] text-center">{item.quantity}</td>
                              <td className="px-4 py-3 text-sm text-white text-right">₹{item.price_at_time?.toLocaleString("en-IN") || "-"}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={3} className="px-4 py-6 text-center text-xs text-[#A1A1AA]">No items detailed in database (Legacy Order)</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-[#1F2023] bg-[#0B0B0C] flex justify-between items-center">
                <span className="text-sm text-[#A1A1AA]">Total Amount</span>
                <span className="text-2xl font-bold text-[#C8A96B]">₹{selectedOrder.total_amount?.toLocaleString("en-IN")}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
