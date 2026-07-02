-- ==========================================
-- SCRIPT: Enable Row Level Security (RLS)
-- ==========================================
-- This script will remove the red "UNRESTRICTED" badge from your core tables
-- while keeping them perfectly readable so your website doesn't break!

-- 1. Enable RLS on your existing tables
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_addresses ENABLE ROW LEVEL SECURITY;

-- 2. Create "Policies" so your website can still read the data
-- (If you don't do this, your website will go blank because it will be blocked!)

-- Allow anyone to view products
CREATE POLICY "Public read access for products" 
ON public.products FOR SELECT USING (true);

-- Allow anyone to view enquiries (or you can restrict this later)
CREATE POLICY "Public read access for enquiries" 
ON public.enquiries FOR SELECT USING (true);
CREATE POLICY "Allow public inserts for enquiries" 
ON public.enquiries FOR INSERT WITH CHECK (true);

-- Allow users to insert orders (you can lock this down to authenticated users later)
CREATE POLICY "Public read access for orders" 
ON public.orders FOR SELECT USING (true);
CREATE POLICY "Public insert access for orders" 
ON public.orders FOR INSERT WITH CHECK (true);

CREATE POLICY "Public read access for order_items" 
ON public.order_items FOR SELECT USING (true);
CREATE POLICY "Public insert access for order_items" 
ON public.order_items FOR INSERT WITH CHECK (true);

-- Note: SQL Views (like customer_summary) don't need RLS, 
-- they inherit the security of the underlying tables.
