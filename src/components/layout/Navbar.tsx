"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Menu,
  ShoppingCart,
  User,
  LogOut,
  X,
  Search
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { allProducts } from "@/lib/products";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string; isAdmin?: boolean; [key: string]: unknown } | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount } = useCart();
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global Search Ctrl+F listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input when search opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      setSearchQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser({
          name: user.user_metadata?.full_name || user.email?.split("@")[0],
          email: user.email,
          isAdmin: user.email === "banswadashivasaikrishna@gmail.com",
        });
      } else {
        setUser(null);
      }
    };

    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser({
            name: session.user.user_metadata?.full_name || session.user.email?.split("@")[0],
            email: session.user.email,
            isAdmin: session.user.email === "banswadashivasaikrishna@gmail.com",
          });
        } else {
          setUser(null);
        }
      },
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push("/login");
  };

  const categoryCounts = allProducts.reduce((acc, p) => {
    if (p.category) {
      acc[p.category] = (acc[p.category] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const categories = Object.keys(categoryCounts);

  const navLinks = [
    { 
      label: "Products", 
      href: "/products",
      subLinks: [
        ...categories.map(c => ({ 
          label: c, 
          count: categoryCounts[c],
          href: c === "Gaming Setups" ? "/gaming" : `/products?category=${encodeURIComponent(c)}` 
        })),
        {
          label: "3D Gaming Ecosystems",
          href: "/gaming",
          count: undefined
        }
      ]
    },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const searchResults = searchQuery 
    ? allProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || (p.brand && p.brand.toLowerCase().includes(searchQuery.toLowerCase())) || (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase())))
    : [];

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? "bg-[#121212]/60 backdrop-blur-xl border-white/10 py-2 shadow-xl" 
            : "bg-[#121212]/30 backdrop-blur-md border-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link 
              className="flex items-center gap-3 group" 
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <div className="w-10 h-10 relative flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500 rounded-sm bg-gradient-to-br from-[#2a2a2a] to-[#111] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_10px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
                <span 
                  className="font-black text-xl tracking-tighter relative z-10"
                  style={{
                    background: "linear-gradient(135deg, #FFD700 0%, #D4AF37 50%, #996515 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.8))"
                  }}
                >
                  SC
                </span>
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-playfair font-bold text-white leading-none tracking-tight">
                  SRINIVASA <span className="text-[var(--color-gold)] italic">COMPUTERS</span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <div key={link.label} className="relative group">
                  <Link 
                    href={link.href}
                    className="font-inter text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[var(--color-gold)] group-hover:after:w-full after:transition-all after:duration-300"
                  >
                    {link.label}
                  </Link>
                  {link.subLinks && (
                    <div className="absolute top-full left-0 pt-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="w-56 bg-[#1A1A1A] border border-white/10 rounded-sm shadow-2xl flex flex-col py-2 relative before:absolute before:-top-6 before:left-0 before:w-full before:h-6">
                        {link.subLinks.map(sub => (
                          <Link 
                            key={sub.label} 
                            href={sub.href}
                            className="px-5 py-2.5 font-inter text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[var(--color-gold)] hover:bg-white/5 transition-colors flex items-center justify-between"
                          >
                            <span>{sub.label}</span>
                            {sub.count !== undefined && (
                              <span className="text-[10px] text-white/90 bg-white/10 px-1.5 py-0.5 rounded-sm tabular-nums">
                                {sub.count}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-6">
              <a href="tel:9440502488" className="hidden lg:flex items-center gap-2 font-source-sans text-sm text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                <Phone className="w-4 h-4" /> 
                <span>944 050 2488</span>
              </a>
              
              <div className="h-6 w-px bg-white/10 hidden lg:block"></div>

              <div className="flex items-center gap-4">
                {/* Search Toggle */}
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="text-gray-300 hover:text-[var(--color-gold)] transition-colors p-2"
                  title="Search (Ctrl+F)"
                >
                  <Search className="w-5 h-5" />
                </button>
                {/* Cart */}
                <Link href="/cart" className="relative text-gray-300 hover:text-[var(--color-gold)] transition-colors p-2">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 ? (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-[var(--color-gold)] text-[#121212] text-[10px] font-bold flex items-center justify-center rounded-full">
                      {cartCount}
                    </span>
                  ) : null}
                </Link>

                {/* User Dropdown / Login */}
                {user ? (
                  <div className="relative group">
                    <button className="flex items-center gap-2 text-gray-300 hover:text-[var(--color-gold)] transition-colors p-2">
                      <User className="w-5 h-5" />
                      <span className="hidden sm:block font-inter text-xs font-bold uppercase tracking-widest truncate max-w-[100px]">
                        {user.name}
                      </span>
                    </button>
                    <div className="absolute right-0 top-full mt-2 w-48 bg-[#1A1A1A] border border-white/10 rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right shadow-2xl">
                      <div className="p-4 border-b border-white/5">
                        <p className="font-source-sans text-sm text-white truncate">{user.email}</p>
                      </div>
                      <div className="py-2">
                        <Link href="/profile" className="block px-4 py-2 font-inter text-xs uppercase tracking-widest text-gray-400 hover:text-[var(--color-gold)] hover:bg-white/5 transition-colors">
                          My Profile
                        </Link>
                        {user.isAdmin && (
                          <Link href="/admin" className="block px-4 py-2 font-inter text-xs uppercase tracking-widest text-[var(--color-gold)] hover:text-white hover:bg-white/5 transition-colors">
                            Admin Dashboard
                          </Link>
                        )}
                      </div>
                      <div className="py-2 border-t border-white/5">
                        <button 
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors"
                        >
                          <LogOut className="w-3 h-3" /> Logout
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link 
                    href="/login" 
                    className="hidden sm:inline-flex items-center px-6 py-2 bg-transparent border border-white/20 text-white font-inter text-xs font-bold uppercase tracking-widest hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-sm"
                  >
                    Sign In
                  </Link>
                )}

                {/* Mobile Menu Toggle */}
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 text-gray-300 hover:text-[var(--color-gold)] transition-colors"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#121212] border-t border-white/10 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link 
                    key={link.label} 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-playfair text-2xl text-white hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                {!user && (
                  <Link 
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mt-4 font-inter text-sm font-bold uppercase tracking-widest text-[var(--color-gold)]"
                  >
                    Sign In / Register
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex justify-center p-6 pt-24 md:pt-32"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-3xl bg-[#121212] border border-white/10 rounded-sm shadow-2xl flex flex-col max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative border-b border-white/10">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search products, brands, or categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none py-6 pl-16 pr-16 text-lg text-white font-source-sans outline-none placeholder-gray-600"
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {searchQuery && (
                <div className="overflow-y-auto p-2">
                  {searchResults.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {searchResults.map((product) => (
                        <Link 
                          href={`/products/${product.id}`} 
                          key={product.id}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center gap-4 p-4 hover:bg-[#1A1A1A] transition-colors rounded-sm group"
                        >
                          <div className="w-12 h-12 bg-white/5 rounded-sm p-1 flex items-center justify-center shrink-0">
                            <Image 
                              src={product.image || "/ease-1000.png"} 
                              alt={product.name}
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          </div>
                          <div className="flex-grow">
                            <h4 className="text-white font-playfair font-bold text-lg group-hover:text-[var(--color-gold)] transition-colors">{product.name}</h4>
                            <p className="text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mt-1">
                              {product.brand} • {product.category}
                            </p>
                          </div>
                          <div className="text-[var(--color-gold)] font-playfair font-bold text-lg whitespace-nowrap">
                            {typeof product.price === 'number' ? `₹${(product.price as number).toLocaleString('en-IN')}` : product.price}
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-gray-500 font-source-sans">
                      No products found matching &quot;{searchQuery}&quot;
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
