import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Check if keys exist AND if the URL is valid (starts with http)
  if (!supabaseUrl || !supabaseKey || !supabaseUrl.startsWith("http")) {
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => // eslint-disable-line @typescript-eslint/no-unused-vars
          request.cookies.set(name, value),
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
      },
    },
  });

  // refreshing the auth token
  const { data: { user } } = await supabase.auth.getUser();

  // Route protection
  const url = request.nextUrl.clone();
  const isAdminRoute = url.pathname.startsWith("/admin");
  const isAdminApiRoute = url.pathname.startsWith("/api/admin") || url.pathname.startsWith("/api/reports");

  if (isAdminRoute || isAdminApiRoute) {
    if (!user) {
      if (isAdminApiRoute) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      url.pathname = "/auth";
      return NextResponse.redirect(url);
    }

    // Enterprise RBAC Admin Check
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
      if (isAdminApiRoute) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
