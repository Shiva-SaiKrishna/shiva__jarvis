"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Archive, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: "Overview", href: "/admin" },
  { icon: Package, label: "Products", href: "/admin/products" },
  { icon: ShoppingCart, label: "Orders", href: "/admin/orders" },
  { icon: Users, label: "Customers", href: "/admin/customers" },
  { icon: Archive, label: "Inventory", href: "/admin/inventory" },
  { icon: Package, label: "Gaming Setups", href: "/admin/gaming-setups" },
  { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
  { icon: LayoutDashboard, label: "Reports", href: "/admin/reports" },
  { icon: Users, label: "Support", href: "/admin/support" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside 
      initial={false}
      animate={{ width: collapsed ? 80 : 260 }}
      className="hidden md:flex flex-col bg-[#111214] border-r border-[#1F2023] h-full relative z-20 shrink-0"
    >
      <div className="flex items-center h-16 px-6 border-b border-[#1F2023]">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#C8A96B] flex items-center justify-center rounded-sm shrink-0">
            <span className="text-[#121212] font-black text-sm">SC</span>
          </div>
          {!collapsed && (
            <span className="font-playfair font-bold text-lg text-white whitespace-nowrap overflow-hidden">
              ADMIN
            </span>
          )}
        </Link>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto overflow-x-hidden">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-200 group relative ${
                isActive 
                  ? "bg-[#C8A96B]/10 text-[#C8A96B]" 
                  : "text-[#A1A1AA] hover:bg-[#1F2023] hover:text-white"
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${isActive ? "text-[#C8A96B]" : "text-[#A1A1AA] group-hover:text-white"}`} />
              {!collapsed && (
                <span className="font-inter text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
              {isActive && !collapsed && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#C8A96B] rounded-r-md"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#1F2023]">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 text-[#A1A1AA] hover:text-white transition-colors hover:bg-[#1F2023] rounded-md"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.aside>
  );
}
