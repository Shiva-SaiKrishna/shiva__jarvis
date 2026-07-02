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
