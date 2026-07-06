"use client";

import { useState } from "react";
import { adaptedProducts } from "@/lib/adapters";
import { Search, AlertTriangle, CheckCircle, ArrowDownToLine } from "lucide-react";

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInventory = adaptedProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.inventory.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inventory Management</h1>
          <p className="text-sm text-gray-500 dark:text-[#A1A1AA] mt-1">Track stock levels and SKU thresholds</p>
        </div>
        <button className="bg-gray-100 dark:bg-[#1F2023] hover:bg-[#27272A] text-gray-900 dark:text-white px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 transition-colors">
          <ArrowDownToLine className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white dark:bg-[#111214] border border-gray-200 dark:border-[#1F2023] rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 dark:text-[#A1A1AA]" />
          <input 
            type="text" 
            placeholder="Search Inventory by Name or SKU..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 dark:bg-[#0B0B0C] border border-gray-200 dark:border-[#1F2023] text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:text-[#A1A1AA] rounded-md pl-10 pr-4 py-2 focus:outline-none focus:border-[#C8A96B] transition-colors"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-[#111214] border border-gray-200 dark:border-[#1F2023] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#1F2023] bg-gray-50 dark:bg-[#0B0B0C]/50">
                <th className="px-6 py-4 text-xs font-medium text-gray-500 dark:text-[#A1A1AA]">Product Detail</th>
                <th className="px-6 py-4 text-xs font-medium text-gray-500 dark:text-[#A1A1AA]">SKU</th>
                <th className="px-6 py-4 text-xs font-medium text-gray-500 dark:text-[#A1A1AA] text-center">Status</th>
                <th className="px-6 py-4 text-xs font-medium text-gray-500 dark:text-[#A1A1AA] text-center">Current Stock</th>
                <th className="px-6 py-4 text-xs font-medium text-gray-500 dark:text-[#A1A1AA] text-center">Reorder Threshold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-[#1F2023]">
              {filteredInventory.map((item) => {
                const isLowStock = item.inventory.stock <= item.inventory.lowStockThreshold;
                const isOutOfStock = item.inventory.stock === 0;

                return (
                  <tr key={item.id} className="hover:bg-gray-100 dark:bg-[#1F2023]/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-gray-900 dark:text-white max-w-[300px] truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 dark:text-[#A1A1AA]">{item.brand} • {item.category}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-[#A1A1AA] font-mono">{item.inventory.sku}</td>
                    <td className="px-6 py-4 text-center">
                      {isOutOfStock ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-500">
                          <AlertTriangle className="w-3 h-3" /> Out of Stock
                        </span>
                      ) : isLowStock ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-500">
                          <AlertTriangle className="w-3 h-3" /> Low Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#22C55E]/10 text-[#22C55E]">
                          <CheckCircle className="w-3 h-3" /> In Stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-lg font-bold ${isLowStock ? 'text-orange-500' : 'text-gray-900 dark:text-white'}`}>
                        {item.inventory.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500 dark:text-[#A1A1AA]">
                      {item.inventory.lowStockThreshold} Units
                    </td>
                  </tr>
                )
              })}
              {filteredInventory.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-[#A1A1AA]">No inventory matches found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
