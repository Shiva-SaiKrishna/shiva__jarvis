import Sidebar from "@/components/admin/Sidebar";
import TopNav from "@/components/admin/TopNav";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/admin/orders");
  }

  let isAdmin = user.email === "banswadashivasaikrishna@gmail.com";
  
  if (!isAdmin) {
    const { data: customerData } = await supabase
      .from("customers")
      .select("is_admin")
      .eq("id", user.id)
      .single();
      
    if (customerData?.is_admin) {
      isAdmin = true;
    }
  }

  if (!isAdmin) {
    redirect("/");
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#0B0B0C] text-white">
      {/* Sidebar Navigation */}
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Sticky Header */}
        <TopNav />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
