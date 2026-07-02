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
