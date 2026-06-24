"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Order } from "@/types/schema";
import { adaptOrder } from "@/lib/adapters";
import { Search, Filter, Loader2, MoreHorizontal, FileText } from "lucide-react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrders() {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .order("created_at", { ascending: false });
        
      if (data) {
        setOrders(data.map(adaptOrder));
      }
      setLoading(false);
    }
    fetchOrders();
  }, [supabase]);

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Order["orderStatus"]) => {
    switch(status) {
      case "Delivered": return "bg-[#22C55E]/10 text-[#22C55E]";
      case "Shipped": return "bg-blue-500/10 text-blue-500";
      case "Processing": return "bg-purple-500/10 text-purple-500";
      case "Pending": return "bg-orange-500/10 text-orange-500";
      case "Cancelled": return "bg-red-500/10 text-red-500";
      default: return "bg-[#1F2023] text-[#A1A1AA]";
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-[#C8A96B] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Orders</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">Manage and track all {orders.length} store orders</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-[#111214] border border-[#1F2023] rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A1AA]" />
          <input 
            type="text" 
            placeholder="Search by Order ID or Customer..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B0B0C] border border-[#1F2023] text-sm text-white placeholder:text-[#A1A1AA] rounded-md pl-10 pr-4 py-2 focus:outline-none focus:border-[#C8A96B] transition-colors"
          />
        </div>
        <button className="bg-[#0B0B0C] border border-[#1F2023] text-white px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 hover:bg-[#1F2023] transition-colors">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-[#111214] border border-[#1F2023] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-[#1F2023] bg-[#0B0B0C]/50">
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Order ID</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Date</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Customer</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Total</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Payment</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Status</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2023]">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#1F2023]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-white uppercase">#{order.id.substring(0, 8)}</span>
                    <p className="text-xs text-[#71717A] mt-0.5">{order.totalItems} items</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-white">{order.customer.name}</p>
                    <p className="text-xs text-[#A1A1AA]">{order.shipping.city}, {order.shipping.state}</p>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-white">₹{order.pricing.totalAmount.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${order.payment.status === 'Paid' ? 'bg-[#22C55E]' : 'bg-orange-500'}`}></div>
                      {order.payment.method}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#71717A] hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                      <FileText className="w-5 h-5 ml-auto" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-[#A1A1AA]">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
