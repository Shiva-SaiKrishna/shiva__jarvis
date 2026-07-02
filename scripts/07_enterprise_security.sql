-- ==========================================
-- Enterprise Security Audit Migration
-- Implementation of Zero Trust RLS and RBAC
-- ==========================================

-- 1. Establish Admin Role
-- Add is_admin flag to customers table to use for RBAC
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS is_admin boolean DEFAULT false;

-- 2. Drop existing wildly open policies
DROP POLICY IF EXISTS "Public read access for products" ON public.products;
DROP POLICY IF EXISTS "Public read access for enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Allow public inserts for enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Public read access for orders" ON public.orders;
DROP POLICY IF EXISTS "Public insert access for orders" ON public.orders;
DROP POLICY IF EXISTS "Public read access for order_items" ON public.order_items;
DROP POLICY IF EXISTS "Public insert access for order_items" ON public.order_items;
DROP POLICY IF EXISTS "Allow anonymous and auth insert for views" ON public.gaming_setup_views;
DROP POLICY IF EXISTS "Allow anonymous and auth insert for clicks" ON public.gaming_setup_clicks;
DROP POLICY IF EXISTS "Allow anonymous and auth insert for builds" ON public.gaming_setup_builds;

-- 3. Ensure RLS is enabled on all tables
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_purchases ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- CORE TABLE POLICIES
-- ==========================================

-- A. Products (Public read, Admin write)
CREATE POLICY "Products are viewable by everyone" ON public.products FOR SELECT USING (true);
CREATE POLICY "Admins can insert products" ON public.products FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "Admins can update products" ON public.products FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "Admins can delete products" ON public.products FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);

-- B. Orders (Owner and Admin access)
CREATE POLICY "Users can view their own orders" ON public.orders FOR SELECT USING (
  customer_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "Users can insert their own orders" ON public.orders FOR INSERT WITH CHECK (
  customer_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "Admins can update orders" ON public.orders FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);

-- C. Order Items (Owner and Admin access)
CREATE POLICY "Users can view their order items" ON public.order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.orders WHERE id = order_items.order_id AND (customer_id = auth.uid() OR EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)))
);
CREATE POLICY "Users can insert their order items" ON public.order_items FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.orders WHERE id = order_items.order_id AND (customer_id = auth.uid() OR EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)))
);

-- D. Customers (Profile isolation + Admin access)
CREATE POLICY "Users can view their own profile" ON public.customers FOR SELECT USING (
  id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = auth.uid() AND c.is_admin = true)
);
CREATE POLICY "Users can update their own profile" ON public.customers FOR UPDATE USING (
  id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = auth.uid() AND c.is_admin = true)
);
CREATE POLICY "Users can insert their own profile" ON public.customers FOR INSERT WITH CHECK (
  id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = auth.uid() AND c.is_admin = true)
);

-- E. Customer Addresses
CREATE POLICY "Users can manage their addresses" ON public.customer_addresses FOR ALL USING (
  customer_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers c WHERE c.id = auth.uid() AND c.is_admin = true)
);

-- F. Enquiries
CREATE POLICY "Anyone can insert enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view enquiries" ON public.enquiries FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);

-- ==========================================
-- GAMING ANALYTICS & BUILDS POLICIES
-- ==========================================

-- Rate limiting/protection concept: Let anon insert, but only admins view.
CREATE POLICY "Anyone can insert views" ON public.gaming_setup_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view analytics views" ON public.gaming_setup_views FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);

CREATE POLICY "Anyone can insert clicks" ON public.gaming_setup_clicks FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view analytics clicks" ON public.gaming_setup_clicks FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);

CREATE POLICY "Anyone can insert builds" ON public.gaming_setup_builds FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view their own builds" ON public.gaming_setup_builds FOR SELECT USING (
  user_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);

CREATE POLICY "Admins can view purchases" ON public.gaming_setup_purchases FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.customers WHERE id = auth.uid() AND is_admin = true)
);
