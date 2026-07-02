import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://axdkwoxxwrvtnrksouql.supabase.co';
const supabaseKey = 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz';
const supabase = createClient(supabaseUrl, supabaseKey);

const productsToInsert = [
  // PCs
  { name: 'Alienware Aurora R15', category: 'Gaming PCs', price: 350000, description: 'Core i9, RTX 4090, 64GB DDR5' },
  { name: 'ROG Strix G15 Desktop', category: 'Gaming PCs', price: 145000, description: 'Ryzen 7, RTX 4070, 32GB RAM' },
  { name: 'Corsair Vengeance i7400', category: 'Gaming PCs', price: 280000, description: 'Core i7, RTX 4080, Liquid Cooled' },
  { name: 'MSI MEG Trident X2', category: 'Gaming PCs', price: 310000, description: 'Core i9, RTX 4090' },
  { name: 'NZXT Player: Three Prime', category: 'Gaming PCs', price: 290000, description: 'Core i9, RTX 4080 Super' },
  // Monitors
  { name: 'Alienware 34 Curved QD-OLED', category: 'Monitors', price: 105000, description: '175Hz, 0.1ms' },
  { name: 'ASUS ROG Swift OLED PG27AQDM', category: 'Monitors', price: 95000, description: '27" 1440p 240Hz OLED' },
  { name: 'Samsung Odyssey Neo G9', category: 'Monitors', price: 180000, description: '49" Mini-LED 240Hz' },
  { name: 'ZOWIE XL2566K', category: 'Monitors', price: 65000, description: '24.5" 360Hz TN panel for Esports' },
  // Keyboards
  { name: 'Corsair K100 RGB', category: 'Peripherals', price: 22000, description: 'Optical-Mechanical' },
  { name: 'Wooting 60HE', category: 'Peripherals', price: 18500, description: 'Analog Mechanical Keyboard' },
  { name: 'Logitech G915 TKL', category: 'Peripherals', price: 19000, description: 'Wireless Low Profile' },
  // Mice
  { name: 'Logitech G Pro X Superlight 2', category: 'Peripherals', price: 14000, description: '60g Wireless Esports Mouse' },
  { name: 'Razer DeathAdder V3 Pro', category: 'Peripherals', price: 13500, description: 'Ergonomic Wireless Esports' },
  { name: 'Finalmouse Starlight Pro', category: 'Peripherals', price: 25000, description: 'Magnesium Alloy 42g' },
  // Audio
  { name: 'Audeze Maxwell', category: 'Peripherals', price: 32000, description: 'Planar Magnetic Gaming Headset' },
  { name: 'SteelSeries Arctis Nova Pro', category: 'Peripherals', price: 35000, description: 'Wireless ANC' }
];

const setupsToInsert = [
  {
    name: "The Cyberdeck V1",
    slug: "cyberdeck-v1",
    description: "Built for competitive 1440p gaming and streaming. Features RTX 4070 and Ryzen 7 in a neon cyberpunk aesthetic.",
    theme: "Cyberpunk",
    images: ["/images/setups/setup_cyberdeck_1782307455178.png"],
    performance_score: 88,
    estimated_fps: { "Cyberpunk 2077": 85, "Valorant": 340 },
    base_price: 145000,
    is_featured: true,
  },
  {
    name: "Nebula Streamer",
    slug: "nebula-streamer",
    description: "The ultimate minimalist white streaming setup. Clean visuals, dual monitors, and uncompromising performance.",
    theme: "Minimalist White",
    images: ["/images/setups/setup_nebula_1782307466622.png"],
    performance_score: 99,
    estimated_fps: { "Cyberpunk 2077": 140, "Valorant": 500 },
    base_price: 320000,
    is_featured: true,
  },
  {
    name: "Esports Pro",
    slug: "esports-pro",
    description: "Stealth black, zero RGB, purely performance-focused aesthetic tailored for 360Hz competitive titles.",
    theme: "Stealth Black",
    images: ["/images/setups/setup_esports_1782307479292.png"],
    performance_score: 95,
    estimated_fps: { "CS:GO 2": 700, "Valorant": 600 },
    base_price: 185000,
    is_featured: false,
  },
  {
    name: "ROG Extreme Battle Station",
    slug: "rog-extreme",
    description: "An ASUS ROG themed ultimate gaming battle station with aggressive styling and massive ultrawide immersion.",
    theme: "ROG Red/Black",
    images: ["/images/setups/setup_rog_1782307491655.png"],
    performance_score: 100,
    estimated_fps: { "Cyberpunk 2077": 160, "Starfield": 120 },
    base_price: 450000,
    is_featured: true,
  },
  {
    name: "Alienware Command",
    slug: "alienware-command",
    description: "Futuristic curved ultrawide ecosystem powered by Lunar Light Alienware chassis.",
    theme: "Sci-Fi Clean",
    images: ["/images/setups/setup_alienware_1782307513675.png"],
    performance_score: 98,
    estimated_fps: { "Cyberpunk 2077": 150, "Call of Duty": 240 },
    base_price: 420000,
    is_featured: false,
  },
  {
    name: "Creator Studio",
    slug: "creator-studio",
    description: "Professional content creator and gaming hybrid. Warm wood accents and unmatched multi-core rendering.",
    theme: "Studio Wood",
    images: ["/images/setups/setup_creator_1782307528597.png"],
    performance_score: 96,
    estimated_fps: { "Premiere Render": "12s", "Valorant": 400 },
    base_price: 350000,
    is_featured: false,
  },
  {
    name: "Sim Racing Apex",
    slug: "racing-sim",
    description: "High-end sim racing rig with triple monitors, direct drive steering wheel, and deep immersion.",
    theme: "Racing Carbon",
    images: ["/images/setups/setup_racing_1782307541150.png"],
    performance_score: 92,
    estimated_fps: { "F1 23": 144, "iRacing": 200 },
    base_price: 280000,
    is_featured: true,
  },
  {
    name: "Mini-ITX Stealth",
    slug: "mini-itx-stealth",
    description: "Compact powerful SFF setup. Zero cable clutter with surprising thermal efficiency.",
    theme: "SFF Stealth",
    images: ["/images/setups/setup_mini_itx_1782307552554.png"],
    performance_score: 85,
    estimated_fps: { "Cyberpunk 2077": 75, "Valorant": 300 },
    base_price: 195000,
    is_featured: false,
  }
];

async function seedDatabase() {
  console.log('🚀 Seeding Gaming Catalog...');

  // 1. Insert Products
  const insertedProducts = [];
  for (const p of productsToInsert) {
    const { data, error } = await supabase
      .from('products')
      .insert({
        name: p.name,
        category: p.category,
        brand: p.name.split(' ')[0], // simple brand extraction
        description: p.description,
        pricing: { costPrice: p.price * 0.8, sellingPrice: p.price, discountPercentage: 0 },
        inventory: { stock: 10, lowStockThreshold: 2, sku: `SKU-${Date.now()}-${Math.floor(Math.random()*1000)}` },
        images: ["/placeholder.jpg"]
      })
      .select('id, name')
      .single();
    
    if (error) {
      console.error('Error inserting product:', error.message);
    } else {
      insertedProducts.push(data);
    }
  }

  console.log(`✅ Inserted ${insertedProducts.length} products.`);

  // 2. Insert Setups
  const insertedSetups = [];
  for (const s of setupsToInsert) {
    // delete previous with same slug just in case
    await supabase.from('gaming_setups').delete().eq('slug', s.slug);
    
    const { data, error } = await supabase
      .from('gaming_setups')
      .insert(s)
      .select('id, name')
      .single();
      
    if (error) {
      console.error('Error inserting setup:', error.message);
    } else {
      insertedSetups.push(data);
    }
  }

  console.log(`✅ Inserted ${insertedSetups.length} gaming setups.`);

  // 3. Map Components (Randomly pick 1 PC, 1 Monitor, 1 KB, 1 Mouse per setup)
  const pcs = insertedProducts.filter(p => p.name.includes('Aurora') || p.name.includes('ROG') || p.name.includes('Corsair') || p.name.includes('Trident') || p.name.includes('NZXT'));
  const monitors = insertedProducts.filter(p => p.name.includes('Monitor') || p.name.includes('Curved') || p.name.includes('Odyssey') || p.name.includes('ZOWIE'));
  const kbs = insertedProducts.filter(p => p.name.includes('Corsair K') || p.name.includes('Wooting') || p.name.includes('Logitech G915'));
  const mice = insertedProducts.filter(p => p.name.includes('Superlight') || p.name.includes('DeathAdder') || p.name.includes('Finalmouse'));

  let componentsMapped = 0;
  for (const setup of insertedSetups) {
    const pc = pcs[Math.floor(Math.random() * pcs.length)];
    const mon = monitors[Math.floor(Math.random() * monitors.length)];
    const kb = kbs[Math.floor(Math.random() * kbs.length)];
    const mouse = mice[Math.floor(Math.random() * mice.length)];

    const components = [
      { setup_id: setup.id, product_id: pc.id, component_type: 'PC' },
      { setup_id: setup.id, product_id: mon.id, component_type: 'Monitor' },
      { setup_id: setup.id, product_id: kb.id, component_type: 'Keyboard' },
      { setup_id: setup.id, product_id: mouse.id, component_type: 'Mouse' }
    ];

    for (const comp of components) {
      const { error } = await supabase.from('gaming_setup_components').insert(comp);
      if (error) console.error('Mapping error:', error.message);
      else componentsMapped++;
    }
  }

  console.log(`✅ Mapped ${componentsMapped} products to setups.`);
  console.log('🎉 Seeding Complete!');
}

seedDatabase();
