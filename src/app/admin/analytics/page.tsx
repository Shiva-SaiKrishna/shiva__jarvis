"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download, FileText, TrendingUp, Users, Package,
  AlertTriangle, CheckCircle, LayoutDashboard,
  ShoppingCart, IndianRupee, Info, Calendar as CalendarIcon
} from "lucide-react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

const getNumericVal = (val: string | number | undefined | null) => parseFloat(String(val).replace(/[^\d.]/g, "")) || 0;

type Product = { id: string | number; name: string; brand: string; category: string; price: number; cost_price: number; stock: number; image_url?: string; created_at: string; legacy_id?: number };
type Order = { id: string; user_id?: string; status: string; total_amount: number; created_at: string; };
type OrderItem = { id: string; order_id: string; product_id: string; quantity: number; price?: number; price_at_purchase?: number; };
type Customer = { id: string; name: string; email: string; address?: string; created_at: string; };

const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#EC4899', '#14B8A6'];
const STATUS_COLORS: Record<string, string> = { Pending: '#F59E0B', Processing: '#3B82F6', Shipped: '#8B5CF6', Delivered: '#10B981', Cancelled: '#EF4444', Returned: '#6B7280' };

export default function AnalyticsDashboard() {
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState("Last 30 Days");

  const [orders, setOrders] = useState<Order[]>([]);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        { data: ordersData },
        { data: itemsData },
        { data: productsData },
        { data: customersData }
      ] = await Promise.all([
        supabase.from('orders').select('*, order_items(*), customers(*)').order("created_at", { ascending: false }),
        supabase.from("order_items").select("*"),
        supabase.from("products").select("*"),
        supabase.from("customers").select("*")
      ]);

      if (ordersData) setOrders(ordersData as Order[]);
      if (itemsData) setOrderItems(itemsData as OrderItem[]);
      if (productsData) setProducts(productsData as Product[]);
      if (customersData) setCustomers(customersData as Customer[]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();

    const ordersChannel = supabase.channel('custom-all-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'order_items' }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'customers' }, fetchData)
      .subscribe();

    return () => {
      supabase.removeChannel(ordersChannel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchData]);

  const { filteredOrders, validOrderIds } = useMemo(() => {
    const now = new Date();
    let start = new Date(0);
    if (dateFilter === "Today") start = new Date(now.setHours(0, 0, 0, 0));
    else if (dateFilter === "Last 7 Days") start = new Date(new Date().setDate(now.getDate() - 7));
    else if (dateFilter === "Last 30 Days") start = new Date(new Date().setDate(now.getDate() - 30));
    else if (dateFilter === "Last 90 Days") start = new Date(new Date().setDate(now.getDate() - 90));
    else if (dateFilter === "Last Year") start = new Date(new Date().setFullYear(now.getFullYear() - 1));

    const end = new Date();
    const filtered = orders.filter(o => {
      const d = new Date(o.created_at);
      return d >= start && d <= end && o.status !== 'Pending' && o.status !== 'Cancelled';
    });
    return { filteredOrders: filtered, start, end, validOrderIds: new Set(filtered.map(o => o.id)) };
  }, [orders, dateFilter]);

  const metrics = useMemo(() => {
    const totalRev = filteredOrders.reduce((acc, o) => acc + getNumericVal(o.total_amount), 0);
    const totalOrders = filteredOrders.length;
    const activeProducts = products.filter(p => p.stock > 0).length;
    const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStock = products.filter(p => p.stock === 0).length;
    const inventoryValue = products.reduce((acc, p) => acc + (p.stock * getNumericVal(p.cost_price)), 0);

    return { totalRev, totalOrders, activeProducts, lowStock, outOfStock, inventoryValue };
  }, [filteredOrders, products]);

  const salesData = useMemo(() => {
    const map: Record<string, number> = {};
    filteredOrders.forEach(o => {
      const date = o.created_at.split('T')[0];
      map[date] = (map[date] || 0) + getNumericVal(o.total_amount);
    });
    return Object.keys(map).map(k => ({ name: k, Revenue: map[k] })).reverse();
  }, [filteredOrders]);

  const statusData = useMemo(() => {
    const map: Record<string, number> = {};
    filteredOrders.forEach(o => {
      const s = o.status || 'Pending';
      const capitalized = s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
      map[capitalized] = (map[capitalized] || 0) + 1;
    });
    return Object.keys(map).map(k => ({ name: k, value: map[k] }));
  }, [filteredOrders]);

  const categoryData = useMemo(() => {
    const map: Record<string, { qty: number, rev: number }> = {};
    (orderItems || []).forEach(item => {
      if (!validOrderIds.has(item.order_id)) return;
      const product = products.find(p => p.id == item.product_id || p.legacy_id == Number(item.product_id));
      const cat = product?.category || 'Uncategorized';
      if (!map[cat]) map[cat] = { qty: 0, rev: 0 };
      map[cat].qty += Number(item.quantity || 0);
      map[cat].rev += (Number(item.quantity || 0) * getNumericVal(item.price));
    });
    return Object.keys(map).map(k => ({ name: k, Quantity: map[k].qty, Revenue: map[k].rev })).sort((a, b) => b.Revenue - a.Revenue);
  }, [orderItems, filteredOrders, products]);

  const brandData = useMemo(() => {
    const map: Record<string, { qty: number, rev: number }> = {};
    (orderItems || []).forEach(item => {
      if (!validOrderIds.has(item.order_id)) return;
      const product = products.find(p => p.id == item.product_id || p.legacy_id == Number(item.product_id));
      const brand = product?.brand || 'Other';
      if (!map[brand]) map[brand] = { qty: 0, rev: 0 };
      map[brand].qty += Number(item.quantity || 0);
      map[brand].rev += (Number(item.quantity || 0) * getNumericVal(item.price));
    });
    return Object.keys(map).map(k => ({ name: k, Units: map[k].qty, Revenue: map[k].rev })).sort((a, b) => b.Units - a.Units);
  }, [orderItems, filteredOrders, products]);

  const topProducts = useMemo(() => {
    const map: Record<string, { qty: number, rev: number }> = {};
    (orderItems || []).forEach(item => {
      if (!validOrderIds.has(item.order_id)) return;
      const pid = item.product_id;
      if (!pid) return;
      if (!map[pid]) map[pid] = { qty: 0, rev: 0 };
      const itemPrice = item.price_at_purchase || item.price || 0;
      map[pid].qty += Number(item.quantity || 0);
      map[pid].rev += (Number(item.quantity || 0) * getNumericVal(itemPrice));
    });
    return Object.keys(map)
      .map(pid => {
        const p = products.find(x => String(x.id) === String(pid) || String(x.legacy_id) === String(pid));
        return {
          id: pid,
          name: p?.name || 'Unknown Product',
          category: p?.category || '-',
          image: p?.image_url || '',
          stock: p?.stock || 0,
          qty: map[pid].qty,
          rev: map[pid].rev
        };
      })
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 10);
  }, [orderItems, products, validOrderIds]);

  const lowStockProducts = useMemo(() => {
    return products.filter(p => p.stock <= 10).sort((a, b) => a.stock - b.stock);
  }, [products]);

  const financials = useMemo(() => {
    const gross = metrics.totalRev;
    const cost = orderItems.reduce((acc, item) => {
      if (!validOrderIds.has(item.order_id)) return acc;
      const product = products.find(p => p.id == item.product_id || p.legacy_id == Number(item.product_id));
      return acc + (item.quantity * getNumericVal(product?.cost_price));
    }, 0);
    const net = gross - cost;
    return { gross, cost, net };
  }, [metrics.totalRev, orderItems, products, validOrderIds]);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Analytics Report", 14, 15);
    autoTable(doc, {
      head: [['Metric', 'Value']],
      body: [
        ['Total Revenue', `Rs. ${metrics.totalRev.toFixed(2)}`],
        ['Total Orders', metrics.totalOrders],
        ['Net Profit', `Rs. ${financials.net.toFixed(2)}`],
        ['Active Products', metrics.activeProducts]
      ],
      startY: 20
    });
    doc.save("Analytics_Report.pdf");
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(topProducts);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Top Products");
    XLSX.writeFile(wb, "Analytics_Report.xlsx");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 bg-[#F9FAFB] dark:bg-gray-50 dark:bg-[#0B0B0C] min-h-screen pb-8 transition-colors duration-200">

      <div className="bg-white dark:bg-white dark:bg-[#111214] border-b border-gray-200 dark:border-gray-200 dark:border-[#1F2023] p-3 rounded-b-xl shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-900 dark:text-white flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-blue-500" />
            Enterprise Analytics
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA]">Real-time accurate data from Supabase</p>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
          <div className="bg-gray-100 dark:bg-gray-100 dark:bg-[#1F2023] p-1 rounded-lg flex shadow-inner">
            {["Today", "Last 7 Days", "Last 30 Days", "Last Year"].map((f) => (
              <button
                key={f}
                onClick={() => setDateFilter(f)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${dateFilter === f
                  ? "bg-white dark:bg-[#2A2B30] text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:text-[#A1A1AA] dark:hover:text-gray-900 dark:text-white"
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button onClick={exportPDF} title="Export PDF" className="p-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-100 dark:bg-[#1F2023] dark:hover:bg-[#2A2B30] rounded-lg text-red-500 transition-colors">
              <FileText className="w-4 h-4" />
            </button>
            <button onClick={exportExcel} title="Export Excel" className="p-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-100 dark:bg-[#1F2023] dark:hover:bg-[#2A2B30] rounded-lg text-emerald-500 transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Total Revenue", val: `₹${metrics.totalRev.toLocaleString()}`, icon: IndianRupee, color: "text-emerald-500", bg: "bg-emerald-500/10" },
            { title: "Total Orders", val: metrics.totalOrders, icon: ShoppingCart, color: "text-blue-500", bg: "bg-blue-500/10" },
            { title: "Active Customers", val: customers.length, icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
            { title: "Active Products", val: metrics.activeProducts, icon: Package, color: "text-amber-500", bg: "bg-amber-500/10" }
          ].map((kpi, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA]">{kpi.title}</p>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.bg}`}>
                  <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-900 dark:text-white tracking-tight">{kpi.val}</h3>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-2 bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl p-4 shadow-sm">
            <div className="mb-4 flex justify-between items-center">
              <div>
                <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white">Revenue Overview</h2>
                <p className="text-xs text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA]">Sales performance over time</p>
              </div>
            </div>
            <div className="h-[220px] w-full">
              <ResponsiveContainer>
                <AreaChart data={salesData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                  <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="Revenue" stroke="#3B82F6" strokeWidth={2} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl p-4 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white">Financial Summary</h2>
              <p className="text-xs text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA] mb-4">Accurate net profit breakdown</p>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-200 dark:border-[#1F2023] pb-2">
                  <span className="text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA]">Gross Revenue</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-900 dark:text-white">{"\u20B9"}{financials.gross.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-200 dark:border-[#1F2023] pb-2 text-red-400">
                  <span>Actual Product Costs</span>
                  <span>-{"\u20B9"}{financials.cost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-2 bg-blue-50 dark:bg-blue-900/20 p-2 rounded-md border border-blue-100 dark:border-blue-900/30">
                <Info className="w-3 h-3 text-blue-500 mt-0.5 shrink-0" />
                <p className="text-[10px] leading-tight text-blue-700 dark:text-blue-300">
                  Taxes post-processing. Refunds via call.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-200 dark:border-[#1F2023]">
              <p className="text-xs text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA]">Net Profit</p>
              <h3 className="text-3xl font-black text-emerald-500 tracking-tight">₹{financials.net.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl p-4 shadow-sm">
            <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white mb-3">Order Status</h2>
            <div className="h-[180px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                    {statusData.map((e, i) => <Cell key={i} fill={STATUS_COLORS[e.name] || COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <RechartsTooltip />
                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl p-4 shadow-sm">
            <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white mb-3">Revenue by Category</h2>
            <div className="h-[180px]">
              <ResponsiveContainer>
                <BarChart data={categoryData} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#374151" opacity={0.2} />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280' }} width={60} />
                  <RechartsTooltip cursor={false} contentStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Revenue" fill="#8B5CF6" radius={[0, 4, 4, 0]} barSize={12} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl p-4 shadow-sm">
            <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white mb-3">Brand Performance</h2>
            <div className="h-[180px]">
              <ResponsiveContainer>
                <BarChart data={brandData.slice(0, 6)} margin={{ bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <RechartsTooltip cursor={false} contentStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="Units" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl p-4 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Low Stock Alerts
              </h2>
              <span className="bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400 px-2 py-0.5 rounded-full text-[10px] font-bold">
                {lowStockProducts.length} Items Action
              </span>
            </div>
            <div className="overflow-y-auto max-h-[200px] pr-2 space-y-2 flex-1">
              {lowStockProducts.length > 0 ? lowStockProducts.map(p => (
                <div key={p.id} className="flex justify-between items-center p-2 bg-red-50 dark:bg-red-500/5 rounded-lg border border-red-100 dark:border-red-500/10">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white dark:bg-gray-100 dark:bg-[#1F2023] rounded-md border border-gray-100 dark:border-[#2A2B30] flex items-center justify-center p-1">
                      {p.image_url ? <img src={p.image_url} alt={p.name} className="object-contain" /> : <Package className="w-4 h-4 text-gray-400" />}
                    </div>
                    <div>
                      <p className="font-semibold text-xs text-gray-900 dark:text-gray-900 dark:text-white line-clamp-1">{p.name}</p>
                      <p className="text-[10px] text-gray-500">{p.category}</p>
                    </div>
                  </div>
                  <div className="text-right whitespace-nowrap ml-2">
                    <p className={`font-black text-xs ${p.stock === 0 ? 'text-red-500' : 'text-amber-500'}`}>{p.stock} Left</p>
                  </div>
                </div>
              )) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <CheckCircle className="w-6 h-6 text-emerald-500 mb-1" />
                  <p className="text-xs">Inventory is healthy</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-100 dark:border-gray-200 dark:border-[#1F2023]">
              <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white">Top Selling Products</h2>
            </div>
            <div className="overflow-x-auto flex-1 max-h-[200px] overflow-y-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-gray-50 dark:bg-[#0B0B0C]/50 text-[10px] text-gray-500 dark:text-gray-500 dark:text-[#A1A1AA] uppercase">
                  <tr>
                    <th className="px-4 py-2 font-medium">Product</th>
                    <th className="px-4 py-2 font-medium text-center">Units</th>
                    <th className="px-4 py-2 font-medium text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-200 dark:divide-[#1F2023]">
                  {topProducts.map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-100 dark:bg-[#1F2023]/30 transition-colors">
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-gray-100 dark:bg-gray-100 dark:bg-[#1F2023] flex items-center justify-center p-0.5 font-bold text-xs text-gray-400">
                            {i + 1}
                          </div>
                          <div>
                            <p className="font-semibold text-xs text-gray-900 dark:text-gray-900 dark:text-white truncate max-w-[120px]">{p.name}</p>
                            <p className="text-[10px] text-gray-500">{p.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-2 text-center font-bold text-xs text-gray-900 dark:text-gray-900 dark:text-white">{p.qty}</td>
                      <td className="px-4 py-2 text-right font-bold text-xs text-emerald-500">₹{p.rev.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-white dark:bg-[#111214] border border-gray-100 dark:border-gray-200 dark:border-[#1F2023] rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 dark:border-gray-200 dark:border-[#1F2023] flex justify-between items-center">
            <h2 className="text-md font-bold text-gray-900 dark:text-gray-900 dark:text-white">Live Order Feed</h2>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <div className="overflow-y-auto max-h-[300px] p-4 space-y-3">
            <AnimatePresence>
              {orders.slice(0, 15).map((o, i) => (
                <motion.div key={o.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-200 dark:border-[#1F2023] last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-full ${STATUS_COLORS[o.status || 'Pending'] ? `bg-[${STATUS_COLORS[o.status || 'Pending']}]/10` : 'bg-gray-100'}`}>
                      <ShoppingCart className="w-3.5 h-3.5 text-gray-500 dark:text-gray-900 dark:text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-gray-900 dark:text-gray-900 dark:text-white">#{o.id.substring(0, 8).toUpperCase()}</p>
                      <p className="text-[10px] text-gray-500">{new Date(o.created_at).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xs text-gray-900 dark:text-gray-900 dark:text-white">₹{Number(o.total_amount || 0).toLocaleString()}</p>
                    <span className="text-[9px] font-bold uppercase" style={{ color: STATUS_COLORS[o.status || 'Pending'] || '#6B7280' }}>
                      {o.status || 'Pending'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
