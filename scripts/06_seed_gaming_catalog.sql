-- 06_seed_gaming_catalog.sql
-- Run this in your Supabase SQL Editor to populate the Gaming Ecosystem!

-- 1. Insert Products (with hardcoded UUIDs so we can link them)
INSERT INTO public.products (id, name, category, price, stock, description)
VALUES 
  -- PCs
  ('11111111-1111-1111-1111-100000000001', 'Alienware Aurora R15', 'Gaming PCs', 350000, 10, 'Core i9, RTX 4090, 64GB DDR5'),
  ('11111111-1111-1111-1111-100000000002', 'ROG Strix G15 Desktop', 'Gaming PCs', 145000, 15, 'Ryzen 7, RTX 4070, 32GB RAM'),
  ('11111111-1111-1111-1111-100000000003', 'Corsair Vengeance i7400', 'Gaming PCs', 280000, 8, 'Core i7, RTX 4080, Liquid Cooled'),
  ('11111111-1111-1111-1111-100000000004', 'MSI MEG Trident X2', 'Gaming PCs', 310000, 5, 'Core i9, RTX 4090'),
  ('11111111-1111-1111-1111-100000000005', 'NZXT Player: Three Prime', 'Gaming PCs', 290000, 12, 'Core i9, RTX 4080 Super'),
  
  -- Monitors
  ('11111111-1111-1111-1111-200000000001', 'Alienware 34 Curved QD-OLED', 'Monitors', 105000, 20, '175Hz, 0.1ms'),
  ('11111111-1111-1111-1111-200000000002', 'ASUS ROG Swift OLED PG27AQDM', 'Monitors', 95000, 18, '27" 1440p 240Hz OLED'),
  ('11111111-1111-1111-1111-200000000003', 'Samsung Odyssey Neo G9', 'Monitors', 180000, 5, '49" Mini-LED 240Hz'),
  ('11111111-1111-1111-1111-200000000004', 'ZOWIE XL2566K', 'Monitors', 65000, 30, '24.5" 360Hz TN panel for Esports'),

  -- Keyboards
  ('11111111-1111-1111-1111-300000000001', 'Corsair K100 RGB', 'Peripherals', 22000, 25, 'Optical-Mechanical'),
  ('11111111-1111-1111-1111-300000000002', 'Wooting 60HE', 'Peripherals', 18500, 10, 'Analog Mechanical Keyboard'),
  ('11111111-1111-1111-1111-300000000003', 'Logitech G915 TKL', 'Peripherals', 19000, 40, 'Wireless Low Profile'),

  -- Mice
  ('11111111-1111-1111-1111-400000000001', 'Logitech G Pro X Superlight 2', 'Peripherals', 14000, 50, '60g Wireless Esports Mouse'),
  ('11111111-1111-1111-1111-400000000002', 'Razer DeathAdder V3 Pro', 'Peripherals', 13500, 45, 'Ergonomic Wireless Esports'),
  ('11111111-1111-1111-1111-400000000003', 'Finalmouse Starlight Pro', 'Peripherals', 25000, 5, 'Magnesium Alloy 42g')
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Gaming Setups
INSERT INTO public.gaming_setups (id, name, slug, description, theme, images, performance_score, estimated_fps, base_price, is_featured)
VALUES
  ('22222222-2222-2222-2222-100000000001', 'The Cyberdeck V1', 'cyberdeck-v1', 'Built for competitive 1440p gaming and streaming. Features RTX 4070 and Ryzen 7 in a neon cyberpunk aesthetic.', 'Cyberpunk', ARRAY['/images/setups/setup_cyberdeck_1782307455178.png'], 88, '{"Cyberpunk 2077": 85, "Valorant": 340}'::jsonb, 145000, true),
  ('22222222-2222-2222-2222-100000000002', 'Nebula Streamer', 'nebula-streamer', 'The ultimate minimalist white streaming setup. Clean visuals, dual monitors, and uncompromising performance.', 'Minimalist White', ARRAY['/images/setups/setup_nebula_1782307466622.png'], 99, '{"Cyberpunk 2077": 140, "Valorant": 500}'::jsonb, 320000, true),
  ('22222222-2222-2222-2222-100000000003', 'Esports Pro', 'esports-pro', 'Stealth black, zero RGB, purely performance-focused aesthetic tailored for 360Hz competitive titles.', 'Stealth Black', ARRAY['/images/setups/setup_esports_1782307479292.png'], 95, '{"CS:GO 2": 700, "Valorant": 600}'::jsonb, 185000, false),
  ('22222222-2222-2222-2222-100000000004', 'ROG Extreme Battle Station', 'rog-extreme', 'An ASUS ROG themed ultimate gaming battle station with aggressive styling and massive ultrawide immersion.', 'ROG Red/Black', ARRAY['/images/setups/setup_rog_1782307491655.png'], 100, '{"Cyberpunk 2077": 160, "Starfield": 120}'::jsonb, 450000, true),
  ('22222222-2222-2222-2222-100000000005', 'Alienware Command', 'alienware-command', 'Futuristic curved ultrawide ecosystem powered by Lunar Light Alienware chassis.', 'Sci-Fi Clean', ARRAY['/images/setups/setup_alienware_1782307513675.png'], 98, '{"Cyberpunk 2077": 150, "Call of Duty": 240}'::jsonb, 420000, false),
  ('22222222-2222-2222-2222-100000000006', 'Creator Studio', 'creator-studio', 'Professional content creator and gaming hybrid. Warm wood accents and unmatched multi-core rendering.', 'Studio Wood', ARRAY['/images/setups/setup_creator_1782307528597.png'], 96, '{"Premiere Render": "12s", "Valorant": 400}'::jsonb, 350000, false),
  ('22222222-2222-2222-2222-100000000007', 'Sim Racing Apex', 'racing-sim', 'High-end sim racing rig with triple monitors, direct drive steering wheel, and deep immersion.', 'Racing Carbon', ARRAY['/images/setups/setup_racing_1782307541150.png'], 92, '{"F1 23": 144, "iRacing": 200}'::jsonb, 280000, true),
  ('22222222-2222-2222-2222-100000000008', 'Mini-ITX Stealth', 'mini-itx-stealth', 'Compact powerful SFF setup. Zero cable clutter with surprising thermal efficiency.', 'SFF Stealth', ARRAY['/images/setups/setup_mini_itx_1782307552554.png'], 85, '{"Cyberpunk 2077": 75, "Valorant": 300}'::jsonb, 195000, false)
ON CONFLICT (id) DO NOTHING;

-- 3. Map Components to Setups
INSERT INTO public.gaming_setup_components (setup_id, product_id, component_type)
VALUES
  -- Cyberdeck (Corsair i7400, Alienware OLED, K100, DeathAdder)
  ('22222222-2222-2222-2222-100000000001', '11111111-1111-1111-1111-100000000003', 'PC'),
  ('22222222-2222-2222-2222-100000000001', '11111111-1111-1111-1111-200000000001', 'Monitor'),
  ('22222222-2222-2222-2222-100000000001', '11111111-1111-1111-1111-300000000001', 'Keyboard'),
  ('22222222-2222-2222-2222-100000000001', '11111111-1111-1111-1111-400000000002', 'Mouse'),

  -- Nebula Streamer (NZXT, ROG Monitor, G915, Superlight)
  ('22222222-2222-2222-2222-100000000002', '11111111-1111-1111-1111-100000000005', 'PC'),
  ('22222222-2222-2222-2222-100000000002', '11111111-1111-1111-1111-200000000002', 'Monitor'),
  ('22222222-2222-2222-2222-100000000002', '11111111-1111-1111-1111-300000000003', 'Keyboard'),
  ('22222222-2222-2222-2222-100000000002', '11111111-1111-1111-1111-400000000001', 'Mouse'),

  -- Esports Pro (ROG Strix, ZOWIE, Wooting, Superlight)
  ('22222222-2222-2222-2222-100000000003', '11111111-1111-1111-1111-100000000002', 'PC'),
  ('22222222-2222-2222-2222-100000000003', '11111111-1111-1111-1111-200000000004', 'Monitor'),
  ('22222222-2222-2222-2222-100000000003', '11111111-1111-1111-1111-300000000002', 'Keyboard'),
  ('22222222-2222-2222-2222-100000000003', '11111111-1111-1111-1111-400000000001', 'Mouse'),

  -- ROG Extreme (Alienware Aurora, Neo G9, K100, Starlight)
  ('22222222-2222-2222-2222-100000000004', '11111111-1111-1111-1111-100000000001', 'PC'),
  ('22222222-2222-2222-2222-100000000004', '11111111-1111-1111-1111-200000000003', 'Monitor'),
  ('22222222-2222-2222-2222-100000000004', '11111111-1111-1111-1111-300000000001', 'Keyboard'),
  ('22222222-2222-2222-2222-100000000004', '11111111-1111-1111-1111-400000000003', 'Mouse')
ON CONFLICT DO NOTHING;
