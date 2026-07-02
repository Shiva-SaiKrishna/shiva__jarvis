-- Migration: Add Gaming Setup Ecosystem Tables
-- Creates tables for setups, components, and reviews.

-- 1. Create gaming_setups table
CREATE TABLE IF NOT EXISTS public.gaming_setups (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  theme text,
  images text[] DEFAULT '{}',
  video_url text,
  performance_score integer CHECK (performance_score >= 0 AND performance_score <= 100),
  estimated_fps jsonb DEFAULT '{}'::jsonb,
  base_price numeric(10, 2) NOT NULL DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create gaming_setup_components table (Bridging Table)
-- Relates a gaming_setup to multiple products (e.g., PC, Monitor, Keyboard)
CREATE TABLE IF NOT EXISTS public.gaming_setup_components (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  setup_id uuid NOT NULL REFERENCES public.gaming_setups(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  component_type text NOT NULL, -- e.g., 'PC', 'Monitor', 'Keyboard'
  is_optional boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(setup_id, product_id)
);

-- 3. Create gaming_setup_reviews table
CREATE TABLE IF NOT EXISTS public.gaming_setup_reviews (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  setup_id uuid NOT NULL REFERENCES public.gaming_setups(id) ON DELETE CASCADE,
  user_id uuid NOT NULL, -- Assuming integration with auth.users or similar
  rating integer CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Optional: Enable RLS (Row Level Security)
ALTER TABLE public.gaming_setups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_reviews ENABLE ROW LEVEL SECURITY;

-- Read policies for public access (adjust as needed)
CREATE POLICY "Public setups are viewable by everyone." ON public.gaming_setups FOR SELECT USING (true);
CREATE POLICY "Public setup components are viewable by everyone." ON public.gaming_setup_components FOR SELECT USING (true);
CREATE POLICY "Public setup reviews are viewable by everyone." ON public.gaming_setup_reviews FOR SELECT USING (true);

-- End of migration
-- Migration: Gaming Setup Analytics and Compatibility Upgrades
-- Rollback safe: Includes DROP statements if run in reverse or to reset

-- ==========================================
-- 1. ANALYTICS TABLES
-- ==========================================

-- A. Views
CREATE TABLE IF NOT EXISTS public.gaming_setup_views (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  setup_id uuid REFERENCES public.gaming_setups(id) ON DELETE CASCADE,
  user_id uuid, -- Nullable for anonymous views
  ip_address text,
  user_agent text,
  viewed_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- B. Clicks (e.g. clicking a component or affiliate link inside a setup)
CREATE TABLE IF NOT EXISTS public.gaming_setup_clicks (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  setup_id uuid REFERENCES public.gaming_setups(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  user_id uuid,
  clicked_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- C. Builds (custom setups users create in the Builder)
CREATE TABLE IF NOT EXISTS public.gaming_setup_builds (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid,
  session_id text, -- for anonymous builder sessions
  components_json jsonb NOT NULL, -- Snapshot of selected products
  total_price numeric(10, 2) NOT NULL,
  estimated_wattage integer,
  is_compatible boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- D. Purchases (completed conversions of a setup or custom build)
CREATE TABLE IF NOT EXISTS public.gaming_setup_purchases (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  build_id uuid REFERENCES public.gaming_setup_builds(id) ON DELETE SET NULL,
  setup_id uuid REFERENCES public.gaming_setups(id) ON DELETE SET NULL,
  order_id text, -- Link to main orders system
  user_id uuid NOT NULL,
  total_revenue numeric(10, 2) NOT NULL,
  purchased_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 2. COMPATIBILITY ARCHITECTURE
-- ==========================================
-- Add JSONB metadata to the existing products table to store detailed specs without altering the core schema rigidly.
-- We use JSONB to store { wattage: 65, socket_type: "AM5", ram_type: "DDR5", psu_requirement: 750 }

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='products' AND column_name='compatibility_metadata') THEN
    ALTER TABLE public.products ADD COLUMN compatibility_metadata jsonb DEFAULT '{}'::jsonb;
  END IF;
END
$$;

-- RLS Policies
ALTER TABLE public.gaming_setup_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gaming_setup_purchases ENABLE ROW LEVEL SECURITY;

-- Allow inserts from authenticated and anonymous users for tracking
CREATE POLICY "Allow anonymous and auth insert for views" ON public.gaming_setup_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous and auth insert for clicks" ON public.gaming_setup_clicks FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous and auth insert for builds" ON public.gaming_setup_builds FOR INSERT WITH CHECK (true);

-- End of migration

/*
-- ==========================================
-- ROLLBACK SCRIPT (Run manually if needed)
-- ==========================================
DROP TABLE IF EXISTS public.gaming_setup_purchases CASCADE;
DROP TABLE IF EXISTS public.gaming_setup_builds CASCADE;
DROP TABLE IF EXISTS public.gaming_setup_clicks CASCADE;
DROP TABLE IF EXISTS public.gaming_setup_views CASCADE;
ALTER TABLE public.products DROP COLUMN IF EXISTS compatibility_metadata;
*/
-- Migration: Enterprise BI Schema & Data Restructuring
-- Note: This establishes the relational structure for the Enterprise BI upgrade.

-- ==========================================
-- 1. ORDERS DOMAIN
-- ==========================================

-- A. order_items
-- Extracts the JSONB items out of the orders table for fast analytics
CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id text NOT NULL, -- References the text ID used in the legacy orders table
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  quantity integer NOT NULL DEFAULT 1,
  price_at_purchase numeric(10,2) NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- B. payments & transactions
CREATE TABLE IF NOT EXISTS public.payments (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id text UNIQUE NOT NULL,
  amount numeric(10,2) NOT NULL,
  payment_method text NOT NULL,
  status text NOT NULL DEFAULT 'Pending',
  transaction_id text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 2. CUSTOMERS DOMAIN
-- ==========================================

CREATE TABLE IF NOT EXISTS public.customers (
  id uuid PRIMARY KEY, -- References auth.users
  email text UNIQUE NOT NULL,
  full_name text,
  phone text,
  total_spent numeric(10,2) DEFAULT 0,
  order_count integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  last_active_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.customer_addresses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id uuid REFERENCES public.customers(id) ON DELETE CASCADE,
  address_line_1 text NOT NULL,
  address_line_2 text,
  city text NOT NULL,
  state text NOT NULL,
  pincode text NOT NULL,
  is_default boolean DEFAULT false
);

-- ==========================================
-- 3. INVENTORY DOMAIN
-- ==========================================

CREATE TABLE IF NOT EXISTS public.inventory_movements (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  quantity_change integer NOT NULL, -- Positive for restock, Negative for sales
  reason text NOT NULL, -- 'SALE', 'RESTOCK', 'RETURN', 'DAMAGE'
  reference_id text, -- order_id or batch_id
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 4. SUPPORT DOMAIN
-- ==========================================

CREATE TABLE IF NOT EXISTS public.support_tickets (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id uuid REFERENCES public.customers(id) ON DELETE SET NULL,
  subject text NOT NULL,
  status text DEFAULT 'Open', -- 'Open', 'In Progress', 'Resolved', 'Closed'
  priority text DEFAULT 'Medium', -- 'Low', 'Medium', 'High', 'Urgent'
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 5. ANALYTICS VIEWS
-- ==========================================

-- A. revenue_summary
CREATE OR REPLACE VIEW public.revenue_summary AS
SELECT 
  DATE_TRUNC('day', created_at) as date,
  SUM(total_amount) as total_revenue,
  COUNT(id) as total_orders
FROM public.orders
WHERE status != 'Cancelled'
GROUP BY DATE_TRUNC('day', created_at);

-- B. product_summary
CREATE OR REPLACE VIEW public.product_summary AS
SELECT 
  p.id,
  p.name,
  p.category,
  COALESCE(SUM(oi.quantity), 0) as total_sold,
  COALESCE(SUM(oi.quantity * oi.price_at_purchase), 0) as total_revenue
FROM public.products p
LEFT JOIN public.order_items oi ON p.id::text = oi.product_id::text
GROUP BY p.id, p.name, p.category;

-- C. customer_summary
CREATE OR REPLACE VIEW public.customer_summary AS
SELECT 
  (SELECT COUNT(id) FROM public.customers) as total_customers,
  (SELECT COALESCE(SUM(total_amount), 0) FROM public.orders WHERE status != 'Cancelled') as total_lifetime_value,
  (SELECT COALESCE(SUM(total_amount), 0) / NULLIF(COUNT(DISTINCT customer_id), 0) FROM public.orders WHERE status != 'Cancelled') as average_ltv;

-- D. inventory_summary
CREATE OR REPLACE VIEW public.inventory_summary AS
SELECT 
  id as product_id,
  name,
  stock,
  category,
  CASE WHEN stock = 0 THEN 'Out of Stock'
       WHEN stock <= 5 THEN 'Low Stock'
       ELSE 'In Stock' END as status
FROM public.products;

-- E. gaming_summary
CREATE OR REPLACE VIEW public.gaming_summary AS
SELECT 
  DATE_TRUNC('day', created_at) as date,
  COUNT(id) as total_builds,
  SUM(total_price) as total_build_value
FROM public.gaming_setup_builds
GROUP BY DATE_TRUNC('day', created_at);

-- Set permissions for views
GRANT SELECT ON public.revenue_summary TO authenticated, anon;
GRANT SELECT ON public.product_summary TO authenticated, anon;
GRANT SELECT ON public.customer_summary TO authenticated, anon;
GRANT SELECT ON public.inventory_summary TO authenticated, anon;
GRANT SELECT ON public.gaming_summary TO authenticated, anon;
