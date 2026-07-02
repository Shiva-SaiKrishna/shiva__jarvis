"use client";

import { useState, Suspense } from "react";
import { Mail, Lock, User, Phone, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

function LoginContent() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              phone: phone,
            },
          },
        });
        if (error) throw error;

        if (data.user) {
          // Add to customers table
          const { error: profileError } = await supabase
            .from("customers")
            .upsert([{ id: data.user.id, full_name: name }]);
          if (profileError) {
            console.log("Profile notice:", profileError.message);
          }
        }
      }

      const redirectUrl = searchParams.get("redirect") || "/";
      router.push(redirectUrl);
      router.refresh();
    } catch (err: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#121212] relative pt-20 pb-20">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, var(--color-gold) 0%, transparent 50%)',
        backgroundSize: '100% 100%'
      }}></div>
      
      <div className="max-w-[440px] w-full bg-[#1A1A1A] border border-white/10 p-12 shadow-2xl rounded-sm relative z-10">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-4 mb-8 group">
            <div className="w-12 h-12 bg-[#121212] border border-[var(--color-gold)] flex items-center justify-center rounded-sm">
              <span className="text-[var(--color-gold)] font-playfair font-black text-xl tracking-tighter">
                SC
              </span>
            </div>
            <div className="text-left">
              <div className="text-xl font-playfair font-bold text-white leading-none tracking-wide">
                SRINIVASA
              </div>
              <div className="text-[10px] text-[var(--color-gold)] font-inter font-bold leading-none mt-1.5 uppercase tracking-[0.2em]">
                Computers
              </div>
            </div>
          </Link>

          <h1 className="text-3xl font-playfair font-bold text-white mb-3">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-gray-400 text-[10px] font-inter font-bold uppercase tracking-widest mb-6">
            {isLogin ? "Sign in to your account" : "Join our trusted network"}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          {!isLogin && (
            <>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-[#121212] border border-white/10 rounded-sm py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:border-[var(--color-gold)] outline-none transition-all font-source-sans text-sm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-[#121212] border border-white/10 rounded-sm py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:border-[var(--color-gold)] outline-none transition-all font-source-sans text-sm"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#121212] border border-white/10 rounded-sm py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:border-[var(--color-gold)] outline-none transition-all font-source-sans text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-[#121212] border border-white/10 rounded-sm py-4 pl-12 pr-4 text-white placeholder-gray-600 focus:border-[var(--color-gold)] outline-none transition-all font-source-sans text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-red-400 text-xs font-inter font-bold pt-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--color-gold)] hover:bg-white disabled:opacity-50 text-[#121212] font-inter font-bold py-4 rounded-sm flex items-center justify-center gap-3 transition-all group mt-8 uppercase text-xs tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            <span>
              {loading
                ? "Please Wait..."
                : isLogin
                  ? "Login Now"
                  : "Register Now"}
            </span>
            {!loading && (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            )}
          </button>
        </form>

        <div className="mt-10 text-center border-t border-white/10 pt-8">
          <p className="text-gray-400 text-[10px] font-inter font-bold uppercase tracking-widest">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-3 text-[var(--color-gold)] hover:text-white font-bold transition-all"
            >
              {isLogin ? "Register Here" : "Login Here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#121212]">
        <div className="text-[var(--color-gold)]">Loading...</div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
