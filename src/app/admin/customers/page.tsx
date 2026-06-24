"use client";

import { useEffect, useState, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import { Order } from "@/types/schema";
import { adaptOrder } from "@/lib/adapters";
import { Search, Loader2, User, Mail, Phone, MapPin } from "lucide-react";

export default function CustomersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrders() {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)");
        
      if (data) {
        setOrders(data.map(adaptOrder));
      }
      setLoading(false);
    }
    fetchOrders();
  }, [supabase]);

  const uniqueCustomers = useMemo(() => {
    const customerMap = new Map();
    orders.forEach(order => {
      const { customer, pricing, orderStatus } = order;
      if (!customerMap.has(customer.name)) {
        customerMap.set(customer.name, {
          ...customer,
          totalSpent: 0,
          ordersCount: 0,
          lastOrderDate: order.createdAt,
          location: order.shipping.city,
        });
      }
      const existing = customerMap.get(customer.name);
      existing.totalSpent += pricing.totalAmount;
      if (orderStatus !== "Cancelled") {
        existing.ordersCount += 1;
      }
      if (new Date(order.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = order.createdAt;
      }
    });
    return Array.from(customerMap.values());
  }, [orders]);

  const filteredCustomers = uniqueCustomers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1 className="text-2xl font-bold text-white">Customers Directory</h1>
          <p className="text-sm text-[#A1A1AA] mt-1">Manage {uniqueCustomers.length} registered customers</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-[#111214] border border-[#1F2023] rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A1AA]" />
          <input 
            type="text" 
            placeholder="Search by Customer Name or Location..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B0B0C] border border-[#1F2023] text-sm text-white placeholder:text-[#A1A1AA] rounded-md pl-10 pr-4 py-2 focus:outline-none focus:border-[#C8A96B] transition-colors"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-[#111214] border border-[#1F2023] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-[#1F2023] bg-[#0B0B0C]/50">
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Customer Profile</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Contact Info</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Location</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Total Spent</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Total Orders</th>
                <th className="px-6 py-4 text-xs font-medium text-[#A1A1AA]">Last Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2023]">
              {filteredCustomers.map((customer, idx) => (
                <tr key={idx} className="hover:bg-[#1F2023]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#C8A96B]/10 text-[#C8A96B] flex items-center justify-center font-bold">
                        {customer.name.substring(0,2).toUpperCase()}
                      </div>
                      <p className="text-sm font-bold text-white">{customer.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5"><Mail className="w-3 h-3"/> {customer.email}</p>
                      <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5"><Phone className="w-3 h-3"/> {customer.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3"/> {customer.location}</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-white">₹{customer.totalSpent.toLocaleString("en-IN")}</td>
                  <td className="px-6 py-4 text-sm text-white text-center">
                    <span className="bg-[#1F2023] px-2.5 py-1 rounded-full text-xs">{customer.ordersCount}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#A1A1AA]">
                    {new Date(customer.lastOrderDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-[#A1A1AA]">
                    <User className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>No customers found matching &quot;{searchTerm}&quot;</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
