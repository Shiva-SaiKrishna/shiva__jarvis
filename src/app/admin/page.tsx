"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { 
  Loader2, 
  TrendingUp, 
  Users, 
  IndianRupee, 
  ArrowUpRight,
  MonitorPlay,
  ShoppingCart
} from "lucide-react";
import { motion } from "framer-motion";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";

const ADMIN_EMAIL = "banswadashivasaikrishna@gmail.com";

interface KPIData {
  revenue: { today: number; week: number; month: number; year: number; growth: number };
  orders: { total: number; pending: number; completed: number; growth: number };
  customers: { total: number; new: number; growth: number };
  products: { total: number; lowStock: number };
}

// Minimal Tooltip for Recharts (Apple/Shopify style)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1C1C1E] border border-[#2C2C2E] p-3 rounded-lg shadow-2xl backdrop-blur-xl">
        <p className="text-[#8E8E93] text-xs mb-1 font-medium">{label}</p>
        <p className="text-white font-bold text-sm">
          {payload[0].name === "Revenue" ? "₹" : ""}{Number(payload[0].value).toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
};

export default function EnterpriseDashboard() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [timeframe, setTimeframe] = useState<"7D" | "30D" | "1Y">("7D");
  
  // Mocking the KPI response based on the new BI views (which would normally be fetched)
  const [kpi] = useState<KPIData>({
    revenue: { today: 145000, week: 850000, month: 3200000, year: 24500000, growth: 12.5 },
    orders: { total: 450, pending: 24, completed: 412, growth: 8.2 },
    customers: { total: 1250, new: 45, growth: 15.4 },
    products: { total: 320, lowStock: 12 }
  });

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const initAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== ADMIN_EMAIL) {
        router.push("/");
        return;
      }
      setIsAdmin(true);
      // In a real implementation, we would query the `revenue_summary` and `sales_summary` views here
      setLoading(false);
    };
    initAdmin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const mockRevenueData = [
    { name: "Mon", Revenue: 120000 },
    { name: "Tue", Revenue: 145000 },
    { name: "Wed", Revenue: 130000 },
    { name: "Thu", Revenue: 175000 },
    { name: "Fri", Revenue: 210000 },
    { name: "Sat", Revenue: 290000 },
    { name: "Sun", Revenue: 245000 },
  ];

  const mockCategoryData = [
    { name: "Laptops", value: 45 },
    { name: "Desktops", value: 25 },
    { name: "Components", value: 20 },
    { name: "Accessories", value: 10 },
  ];

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="space-y-8 pb-12 font-inter bg-[#000000] min-h-screen text-[#F5F5F7]">
      
      {/* Header - Apple Style Minimal */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white tracking-tight">Overview</h1>
          <p className="text-sm text-[#8E8E93] mt-1 font-medium">Enterprise Business Intelligence</p>
        </div>
        <div className="flex items-center gap-2 bg-[#1C1C1E] p-1 rounded-lg border border-[#2C2C2E]">
          {["7D", "30D", "1Y"].map((t) => (
            <button 
              key={t}
              onClick={() => setTimeframe(t as "7D" | "30D" | "1Y")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                timeframe === t 
                  ? "bg-[#2C2C2E] text-white shadow-sm" 
                  : "text-[#8E8E93] hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Grid - Shopify/Apple Premium */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue KPI */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#1C1C1E] border border-[#2C2C2E] p-5 rounded-2xl flex flex-col justify-between h-40 group">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-[#8E8E93]">Total Revenue</p>
            <div className="p-2 bg-[#30D158]/10 rounded-lg">
              <IndianRupee className="w-4 h-4 text-[#30D158]" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-semibold text-white tracking-tight mb-1">
              ₹{kpi.revenue.month.toLocaleString("en-IN")}
            </h3>
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="text-[#30D158] bg-[#30D158]/10 px-1.5 py-0.5 rounded flex items-center">
                <TrendingUp className="w-3 h-3 mr-1"/> +{kpi.revenue.growth}%
              </span>
              <span className="text-[#8E8E93]">vs last month</span>
            </div>
          </div>
        </motion.div>

        {/* Orders KPI */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#1C1C1E] border border-[#2C2C2E] p-5 rounded-2xl flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-[#8E8E93]">Total Orders</p>
            <div className="p-2 bg-[#0A84FF]/10 rounded-lg">
              <ShoppingCart className="w-4 h-4 text-[#0A84FF]" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-semibold text-white tracking-tight mb-1">{kpi.orders.total}</h3>
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="text-[#30D158] bg-[#30D158]/10 px-1.5 py-0.5 rounded flex items-center">
                <TrendingUp className="w-3 h-3 mr-1"/> +{kpi.orders.growth}%
              </span>
              <span className="text-[#8E8E93]">{kpi.orders.pending} pending</span>
            </div>
          </div>
        </motion.div>

        {/* Customers KPI */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#1C1C1E] border border-[#2C2C2E] p-5 rounded-2xl flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-[#8E8E93]">Active Customers</p>
            <div className="p-2 bg-[#BF5AF2]/10 rounded-lg">
              <Users className="w-4 h-4 text-[#BF5AF2]" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-semibold text-white tracking-tight mb-1">{kpi.customers.total}</h3>
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="text-[#30D158] bg-[#30D158]/10 px-1.5 py-0.5 rounded flex items-center">
                <TrendingUp className="w-3 h-3 mr-1"/> +{kpi.customers.growth}%
              </span>
              <span className="text-[#8E8E93]">{kpi.customers.new} new today</span>
            </div>
          </div>
        </motion.div>

        {/* Gaming Ecosystem KPI */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#1C1C1E] border border-[#2C2C2E] p-5 rounded-2xl flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <p className="text-sm font-semibold text-[#8E8E93]">Setup Conversions</p>
            <div className="p-2 bg-[#FF9F0A]/10 rounded-lg">
              <MonitorPlay className="w-4 h-4 text-[#FF9F0A]" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-semibold text-white tracking-tight mb-1">4.2%</h3>
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="text-[#30D158] bg-[#30D158]/10 px-1.5 py-0.5 rounded flex items-center">
                <TrendingUp className="w-3 h-3 mr-1"/> +1.1%
              </span>
              <span className="text-[#8E8E93]">32 builds today</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Area Chart */}
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-2 bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white tracking-tight">Revenue Trends</h2>
              <p className="text-xs text-[#8E8E93] font-medium">Daily revenue over the selected period</p>
            </div>
            <button className="text-xs font-semibold text-[#0A84FF] hover:text-white flex items-center gap-1 transition-colors">
              Full Report <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockRevenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0A84FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0A84FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2C2C2E" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8E8E93', fontWeight: 500 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8E8E93', fontWeight: 500 }} tickFormatter={(val) => `₹${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#48484A', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="Revenue" stroke="#0A84FF" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" activeDot={{ r: 6, strokeWidth: 0, fill: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Distribution */}
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-6 flex flex-col">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white tracking-tight">Sales by Category</h2>
            <p className="text-xs text-[#8E8E93] font-medium">Volume distribution</p>
          </div>
          
          <div className="flex-1 min-h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockCategoryData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#2C2C2E" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8E8E93', fontWeight: 500 }} />
                <Tooltip cursor={{ fill: '#2C2C2E' }} contentStyle={{ backgroundColor: '#1C1C1E', borderColor: '#2C2C2E', borderRadius: '8px' }} itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 600 }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                  {mockCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#0A84FF' : '#48484A'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
