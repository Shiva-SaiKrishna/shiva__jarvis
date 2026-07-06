export type Product = {
  id: number;
  name: string;
  price: string;
  image?: string;
  category?: string;
  subCategory?: string;
  brand?: string;
  rating?: number;
  reviews?: number;
  badge?: string;
  specs?: string[];
  tag?: string;
  tagColor?: string;
  inStock?: boolean;
};

export const allProducts: Product[] = [
  { 
    id: 1, 
    name: "EASE 1000 Semi Value Counter", 
    price: "Call for Price", 
    category: "Currency Counters", 
    brand: "Ease", 
    image: "/ease-1000.png",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    specs: ["Type: Semi-value counting machine", "Detection: Advanced UV/MG counterfeit detection", "Performance: High-speed continuous processing", "Design: Compact and durable footprint"]
  },
  { 
    id: 2, 
    name: "INX 4000 Mix Value Counter", 
    price: "Call for Price", 
    category: "Currency Counters", 
    brand: "INX", 
    image: "/inx-4000.png",
    rating: 5.0,
    reviews: 89,
    inStock: true,
    specs: ["Type: Mixed denomination value counter", "Detection: Multi-sensor advanced counterfeit detection", "Interface: Intuitive touch screen interface", "Features: Ability to sort and batch by denomination"]
  },
  { 
    id: 5, 
    name: "BANKOMAT CURRENCY COUNTER", 
    price: "Call for Price", 
    category: "Currency Counters", 
    brand: "Bankomat",
    image: "/bankomat_counter.png",
    rating: 4.5,
    reviews: 42,
    inStock: true,
    specs: ["Type: Heavy duty currency processor", "Detection: Multi-currency detection support", "Accessories: Protective dust cover included", "Performance: Continuous heavy-load operation"]
  },
  { 
    id: 6, 
    name: "MARC NOTE COUNTING MACHINE", 
    price: "Call for Price", 
    category: "Currency Counters", 
    brand: "Marc",
    image: "/marc_counter.png",
    rating: 4.6,
    reviews: 56,
    inStock: true,
    specs: ["Type: Basic reliable note counting", "Security: Built-in fake note alarm system", "Features: Easy batching and adding functions", "Performance: Fast and accurate counting"]
  },

  { 
    id: 8, 
    name: "DELL OPTIPLEX Full PC Setup", 
    price: "Call for Price", 
    category: "PCs", 
    brand: "Dell", 
    image: "/images/dell_full_setup.png",
    rating: 4.8,
    reviews: 320,
    inStock: true,
    specs: ["Processor: Intel Core i7-12700", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"]
  },
  { 
    id: 9, 
    name: "HP ELITEDESK Full PC Setup", 
    price: "Call for Price", 
    category: "PCs", 
    brand: "HP", 
    image: "/images/hp_full_setup.png",
    rating: 4.7,
    reviews: 245,
    inStock: true,
    specs: ["Processor: Intel Core i7-12700", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"]
  },
  { 
    id: 10, 
    name: "LENOVO THINKCENTRE Full PC Setup", 
    price: "Call for Price", 
    category: "PCs", 
    brand: "Lenovo", 
    image: "/images/lenovo_full_setup.png",
    rating: 4.9,
    reviews: 180,
    inStock: true,
    specs: ["Processor: Intel Core i5-12400", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"]
  },
  { id: 104, name: "Lenovo ThinkCentre M70q Full PC Setup", price: "₹55,000", image: "/images/lenovo_full_setup.png", category: "PCs", brand: "Lenovo", rating: 4.9, reviews: 180, inStock: true, specs: ["Processor: Intel Core i5-12400", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 105, name: "ASUS ExpertCenter D5 Full PC Setup", price: "₹48,000", image: "/images/asus_full_setup.png", category: "PCs", brand: "ASUS", rating: 4.8, reviews: 120, inStock: true, specs: ["Processor: Intel Core i5-12400", "Memory: 8GB DDR4 RAM", "Storage: 256GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },

  { id: 107, name: "Acer Predator Orion 7000", price: "₹2,45,000", image: "/images/acer_full_setup.png", category: "Gaming Setups", brand: "Acer", rating: 4.8, reviews: 189, inStock: true, specs: ["Processor: Intel Core i9-13900KF", "Memory: 64GB DDR5 RAM", "Storage: 2TB PCIe Gen4 SSD", "Graphics: NVIDIA GeForce RTX 4090 24GB"] },
  { id: 108, name: "Custom AMD Ryzen 9 Workstation", price: "₹1,65,000", image: "/images/asus_full_setup.png", category: "Gaming Setups", brand: "Custom Built", rating: 5.0, reviews: 42, inStock: true, specs: ["Processor: AMD Ryzen 9 7950X (16 Cores)", "Memory: 32GB DDR5 6000MHz", "Storage: 2TB Gen4 NVMe SSD", "Graphics: NVIDIA RTX 4070 Ti"] },
  { id: 109, name: "MSI PRO DP130 Full PC Setup", price: "₹62,000", image: "/images/msi_pro_dp21_custom.png", category: "PCs", brand: "MSI", rating: 4.6, reviews: 95, inStock: true, specs: ["Processor: Intel Core i7-12700F", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 110, name: "Dell OptiPlex 7000 Full PC Setup", price: "₹1,05,000", image: "/images/dell_full_setup.png", category: "PCs", brand: "Dell", rating: 4.9, reviews: 310, inStock: true, specs: ["Processor: Intel Core i9-12900", "Memory: 32GB DDR5 RAM", "Storage: 1TB PCIe NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 111, name: "Dell Precision 3660 Full PC Setup", price: "₹1,35,000", image: "/images/dell_full_setup.png", category: "PCs", brand: "Dell", rating: 4.8, reviews: 150, inStock: true, specs: ["Processor: Intel Core i7-12700K", "Memory: 32GB ECC RAM", "Storage: 1TB NVMe SSD", "Includes: 27-inch 4K Monitor, Keyboard, Mouse"] },
  { id: 112, name: "Dell Vostro 3910 Full PC Setup", price: "₹52,000", image: "/images/dell_full_setup.png", category: "PCs", brand: "Dell", rating: 4.5, reviews: 420, inStock: true, specs: ["Processor: Intel Core i5-12400", "Memory: 8GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 22-inch Monitor, Keyboard, Mouse"] },
  { id: 113, name: "HP ProDesk 400 G7 Full PC Setup", price: "₹58,000", image: "/images/hp_full_setup.png", category: "PCs", brand: "HP", rating: 4.6, reviews: 290, inStock: true, specs: ["Processor: Intel Core i5-10500", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 114, name: "HP Z2 G9 Full PC Setup", price: "₹1,45,000", image: "/images/hp_full_setup.png", category: "PCs", brand: "HP", rating: 4.9, reviews: 85, inStock: true, specs: ["Processor: Intel Core i7-13700", "Memory: 64GB DDR5 RAM", "Storage: 2TB NVMe SSD", "Includes: 27-inch 4K Monitor, Keyboard, Mouse"] },
  { id: 115, name: "HP Elite Mini 800 G9 Full PC Setup", price: "₹82,000", image: "/images/hp_full_setup.png", category: "PCs", brand: "HP", rating: 4.8, reviews: 142, inStock: true, specs: ["Processor: Intel Core i7-12700T", "Memory: 16GB DDR5 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 116, name: "Lenovo ThinkStation P360 Full PC Setup", price: "₹1,28,000", image: "/images/lenovo_full_setup.png", category: "PCs", brand: "Lenovo", rating: 4.7, reviews: 110, inStock: true, specs: ["Processor: Intel Core i9-12900K", "Memory: 32GB DDR5 4400MHz", "Storage: 1TB NVMe SSD", "Includes: 27-inch Monitor, Keyboard, Mouse"] },
  { id: 117, name: "Lenovo V50s Full PC Setup", price: "₹48,000", image: "/images/lenovo_full_setup.png", category: "PCs", brand: "Lenovo", rating: 4.4, reviews: 360, inStock: true, specs: ["Processor: Intel Core i5-10400", "Memory: 8GB DDR4 RAM", "Storage: 256GB SSD + 1TB HDD", "Includes: 22-inch Monitor, Keyboard, Mouse"] },
  { id: 118, name: "Lenovo ThinkCentre Neo 50s Full PC Setup", price: "₹56,500", image: "/images/lenovo_full_setup.png", category: "PCs", brand: "Lenovo", rating: 4.6, reviews: 215, inStock: true, specs: ["Processor: Intel Core i5-12400", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 119, name: "ASUS ProArt Station PD5 Full PC Setup", price: "₹1,55,000", image: "/images/asus_full_setup.png", category: "PCs", brand: "ASUS", rating: 4.9, reviews: 68, inStock: true, specs: ["Processor: Intel Core i7-13700", "Memory: 32GB DDR4 RAM", "Storage: 1TB NVMe SSD", "Includes: 27-inch ProArt Monitor, Keyboard, Mouse"] },
  { id: 120, name: "ASUS ExpertCenter D7 Full PC Setup", price: "₹75,000", image: "/images/asus_full_setup.png", category: "PCs", brand: "ASUS", rating: 4.7, reviews: 180, inStock: true, specs: ["Processor: Intel Core i7-12700", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 121, name: "Acer Veriton M200 Full PC Setup", price: "₹49,000", image: "/images/acer_full_setup.png", category: "PCs", brand: "Acer", rating: 4.3, reviews: 290, inStock: true, specs: ["Processor: Intel Core i5-11400", "Memory: 8GB RAM", "Storage: 512GB NVMe SSD", "Includes: 22-inch Monitor, Keyboard, Mouse"] },
  { id: 122, name: "Intel NUC 13 Pro Full PC Setup", price: "₹68,000", image: "/images/intel_full_setup.png", category: "PCs", brand: "Intel", rating: 4.8, reviews: 135, inStock: true, specs: ["Processor: Intel Core i7-1360P", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 123, name: "Dell OptiPlex 3000 Micro Full PC Setup", price: "₹51,000", image: "/images/dell_full_setup.png", category: "PCs", brand: "Dell", rating: 4.5, reviews: 410, inStock: true, specs: ["Processor: Intel Core i5-12500T", "Memory: 16GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },
  { id: 124, name: "MSI PRO DP21 Full PC Setup", price: "₹54,000", image: "/images/msi_pro_dp21_custom.png", category: "PCs", brand: "MSI", rating: 4.6, reviews: 120, inStock: true, specs: ["Processor: Intel Core i5-12400", "Memory: 8GB DDR4 RAM", "Storage: 512GB NVMe SSD", "Includes: 24-inch Monitor, Keyboard, Mouse"] },

  { id: 4, name: "CP Plus 2.4MP Dome Camera", price: "₹1,200", image: "/cpplus_dome_camera.png", category: "CCTV", brand: "CP Plus", rating: 4.5, reviews: 320, inStock: true, specs: ["Resolution: 2.4 Megapixel crisp image sensor", "Night Vision: Smart IR Range up to 20 meters", "Monitoring: 24/7 Day and Night Vision capable", "Design: Indoor dome housing"] },
  { id: 41, name: "Hikvision 2MP Bullet Camera", price: "Call for Price", image: "/hikvision_bullet_camera.png", category: "CCTV", brand: "Hikvision", rating: 4.6, reviews: 280, inStock: true, specs: ["Resolution: 2 Megapixel High Definition Output", "Durability: Weatherproof IP66 rated housing", "Night Vision: IR Range up to 30 meters", "Design: Outdoor bullet style camera"] },
  { id: 42, name: "CP Plus 4 Channel DVR", price: "Call for Price", image: "/cpplus_4ch_dvr.png", category: "CCTV", brand: "CP Plus", rating: 4.7, reviews: 150, inStock: true, specs: ["Channels: 4 Channel HD Video Recording", "Connectivity: Smart Mobile App Support", "Storage: Supports up to 6TB HDD for long retention", "Video: H.265 compression technology"] },
  { id: 43, name: "Dahua 8 Channel NVR", price: "Call for Price", image: "/dahua_8ch_nvr.png", category: "CCTV", brand: "Dahua", rating: 4.8, reviews: 110, inStock: true, specs: ["Channels: 8 Channel IP Camera Support", "Resolution: High-resolution 4K Decoding", "Video: Smart H.265+ Compression technology", "Network: High bandwidth gigabit port"] },
  { id: 44, name: "True View 4MP IP Camera", price: "Call for Price", image: "/trueview_ip_camera.png", category: "CCTV", brand: "True View", rating: 4.4, reviews: 85, inStock: true, specs: ["Resolution: 4 Megapixel ultra-clear resolution", "Power: PoE (Power over Ethernet) Support", "Features: Smart Motion Detection algorithms", "Network: Seamless IP network integration"] },
  { id: 45, name: "ActivePixel Wi-Fi PTZ Camera", price: "Call for Price", image: "/activepixel_ptz_camera.png", category: "CCTV", brand: "ActivePixel", rating: 4.5, reviews: 130, inStock: true, specs: ["Movement: 360 Degree Pan and Tilt functionality", "Connectivity: Wireless Wi-Fi Connectivity", "Audio: Built-in two-way audio communication", "Control: Remote app-based PTZ control"] },

  { id: 16, name: "Fingers Wireless Mouse", price: "₹450", image: "/fingers_wireless_mouse.png", category: "Accessories", brand: "Fingers", rating: 4.2, reviews: 450, inStock: true, specs: ["Connectivity: 2.4GHz Wireless USB receiver", "Design: Comfortable ergonomic design", "Battery: Ultra-long battery life", "Tracking: Precision optical tracking"] },
  { id: 17, name: "Gaming Keyboard RGB", price: "₹1,200", image: "/gaming_keyboard_rgb.png", category: "Accessories", brand: "Generic", rating: 4.4, reviews: 230, inStock: true, specs: ["Lighting: Customizable RGB Backlighting", "Switches: Tactile Mechanical Feel keys", "Gaming: Anti-ghosting key technology", "Build: Durable frame for intense gaming"] },
  { id: 21, name: "CyberPower 1000VA UPS", price: "Call for Price", image: "/cyberpower_1000va_ups.png", category: "Accessories", brand: "CyberPower", rating: 4.7, reviews: 140, inStock: true, specs: ["Capacity: 1000VA / 600W Output Capacity", "Protection: Automatic Voltage Regulation (AVR)", "Safety: Built-in Overload Protection", "Backup: Reliable battery backup during outages"] },

  { id: 1001, name: "The Cyberdeck V1", price: "₹1,45,000", image: "/images/gaming_hero_bg.png", category: "Gaming Setups", brand: "Custom Build", rating: 5.0, reviews: 45, inStock: true, specs: ["Graphics: NVIDIA GeForce RTX 4070", "Processor: AMD Ryzen 7 Processor", "Aesthetic: Custom Cyberpunk Neon Theme", "Performance: High-FPS 1440p Gaming"] },
  { id: 1002, name: "Nebula Streamer", price: "₹3,20,000", image: "/images/gaming_hero_bg.png", category: "Gaming Setups", brand: "Custom Build", rating: 4.9, reviews: 89, inStock: true, specs: ["Graphics: NVIDIA GeForce RTX 4080 Super", "Processor: Intel Core i9 Processor", "Setup: Includes Dual Monitor Setup", "Performance: Ultimate 4K Streaming Rig"] },
  { id: 1003, name: "Esports Pro", price: "₹1,85,000", image: "/asus_rog.png", category: "Gaming Setups", brand: "Custom Build", rating: 4.8, reviews: 112, inStock: true, specs: ["Display: Ultra-fast 360Hz Display included", "Performance: Zero Input Lag optimization", "Aesthetic: Minimalist Stealth Aesthetic", "Gaming: Built for Competitive Esports"] },

  { id: 3, name: "HP LaserJet Pro M126nw", price: "₹18,200", image: "/hp_laserjet_m126nw.png", category: "Printers", brand: "HP", rating: 4.8, reviews: 520, inStock: true, specs: ["Functions: Print, Copy, and Scan", "Connectivity: Built-in Wireless connectivity", "Speed: Fast printing up to 20 ppm", "Features: Seamless mobile printing capability"] },
  { id: 29, name: "Canon Pixma G3000", price: "₹14,500", image: "/canon_pixma_g3000.png", category: "Printers", brand: "Canon", rating: 4.6, reviews: 340, inStock: true, specs: ["System: High-capacity InkTank System", "Functions: Print, Scan, and Copy", "Connectivity: Wi-Fi enabled for wireless printing", "Yield: Extremely high page yield per refill"] },
  { id: 30, name: "HP Original Toner 88A", price: "₹4,200", image: "/hp_88a_toner.png", category: "Printers", brand: "HP", rating: 4.9, reviews: 890, inStock: true, specs: ["Type: Original HP Cartridge", "Yield: Approximately 1500 pages yield", "Quality: Delivers sharp black text", "Reliability: Guaranteed HP reliability"] },
  { id: 31, name: "Epson 003 Ink Bottle (Black)", price: "₹650", image: "/epson_003_ink.png", category: "Printers", brand: "Epson", rating: 4.8, reviews: 620, inStock: true, specs: ["Type: Original Epson Ink", "Volume: Large 65ml ink volume", "Formulation: High yield formulation", "Quality: Smudge-resistant prints"] },
  { id: 32, name: "Brother TN-2365 Toner Cartridge", price: "₹3,800", image: "/brother_tn2365_toner.png", category: "Printers", brand: "Brother", rating: 4.7, reviews: 210, inStock: true, specs: ["Type: Original Brother Cartridge", "Yield: Approximately 2600 pages yield", "Quality: Consistent professional quality", "Reliability: Precision-engineered for Brother printers"] },
  { id: 33, name: "Canon NPG-59 Toner Black", price: "₹2,500", image: "/canon_npg59_toner.png", category: "Printers", brand: "Canon", rating: 4.6, reviews: 150, inStock: true, specs: ["Type: Genuine Copier Toner", "Application: High volume printing tasks", "Performance: Reliable day-to-day performance", "Quality: Crisp and clear text documents"] },
  // High-Performance Value (Core i5 / i7 under ₹65k)
  { 
    id: 411, 
    name: "HP Victus Gaming (Ryzen 7)", 
    price: "₹65,990", 
    image: "/images/pcs/real_hp_pavilion_14.webp", 
    category: "Laptops", 
    brand: "HP", 
    rating: 4.6, 
    reviews: 840, 
    inStock: true, 
    specs: [
      "Graphics: 4GB NVIDIA GeForce RTX 2050",
      "Memory & Storage: 16GB DDR5 (Upgradable), 512GB SSD",
      "Display: 15.6-inch FHD (1920x1080) 144Hz, 300 nits, IPS",
      "Features: Win11, M365 Office24, Mica Silver, 2.29kg",
      "Processor: AMD Ryzen 7 7445HS"
    ]
  },
  { 
    id: 412, 
    name: "Acer Nitro V (Core i5)", 
    price: "₹64,990", 
    image: "/images/pcs/real_acer_aspire_15_as15_42.webp", 
    category: "Laptops", 
    brand: "Acer", 
    rating: 4.5, 
    reviews: 320, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i5-13420H (13th Gen)",
      "Performance: 16GB DDR5 RAM; 512GB Gen4 SSD",
      "Display: 15.6-inch FHD IPS 144Hz",
      "Graphics: RTX 4050 6GB Graphics",
      "Value: Best-in-class gaming under 65k"
    ]
  },
  { 
    id: 414, 
    name: "ASUS Vivobook 16X (Core i7)", 
    price: "₹61,990", 
    image: "/images/pcs/real_asus_vivobook_s16.webp", 
    category: "Laptops", 
    brand: "ASUS", 
    rating: 4.4, 
    reviews: 540, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i7-12650H",
      "Performance: 16GB RAM; 512GB SSD",
      "Display: 16.0-inch WUXGA (1920x1200) display",
      "Cooling: ASUS IceCool thermal technology",
      "Value: Premium Core i7 productivity under 65k"
    ]
  },
  { 
    id: 415, 
    name: "Lenovo IdeaPad Gaming 3 (Core i5)", 
    price: "₹58,990", 
    image: "/lenovo_ideapad.png", 
    category: "Laptops", 
    brand: "Lenovo", 
    rating: 4.5, 
    reviews: 950, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i5-12450H",
      "Performance: 16GB RAM; 512GB SSD",
      "Display: 15.6-inch FHD 120Hz",
      "Graphics: RTX 3050 4GB Graphics",
      "Value: Excellent all-rounder under 60k"
    ]
  },
  { 
    id: 416, 
    name: "MSI Cyborg 15 (Core i7)", 
    price: "₹64,990", 
    image: "/msi_gaming.png", 
    category: "Laptops", 
    brand: "MSI", 
    rating: 4.6, 
    reviews: 610, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i7-12650H",
      "Performance: 16GB DDR5 RAM; 512GB SSD",
      "Display: 15.6-inch FHD 144Hz",
      "Graphics: RTX 4050 6GB Graphics",
      "Value: Peak Core i7 gaming value at 65k"
    ]
  },
  { 
    id: 417, 
    name: "Dell G15 5520 (Core i5)", 
    price: "₹62,490", 
    image: "/dell_g15.png", 
    category: "Laptops", 
    brand: "Dell", 
    rating: 4.7, 
    reviews: 1250, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i5-12500H (12 Cores)",
      "Performance: 16GB RAM; 512GB SSD",
      "Display: 15.6-inch FHD 120Hz",
      "Graphics: RTX 3050 4GB Graphics",
      "Value: Incredible 12-core multi-tasking under 65k"
    ]
  },
  { 
    id: 418, 
    name: "Acer Swift 3 EVO (Core i5)", 
    price: "₹59,990", 
    image: "/images/pcs/real_acer_aspire_15_as15_42.webp", 
    category: "Laptops", 
    brand: "Acer", 
    rating: 4.8, 
    reviews: 420, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i5-1240P (12th Gen)",
      "Performance: 16GB LPDDR4X RAM; 512GB PCIe SSD",
      "Display: 14-inch QHD (2560x1440) IPS",
      "Platform: Intel EVO Certified thin & light",
      "Value: Unbeatable display and portability under 60k"
    ]
  },

  // Mid-Range (Core 5 / Ultra 5 / Ryzen 5)
  { 
    id: 405, 
    name: "ASUS Vivobook S16 (14th Gen)", 
    price: "₹68,990", 
    image: "/images/pcs/real_asus_vivobook_s16.webp", 
    category: "Laptops", 
    brand: "ASUS", 
    rating: 4.1, 
    reviews: 66, 
    inStock: true, 
    specs: [
      "Processor: Intel Core 5-120U (14th Gen)",
      "Performance: 16GB RAM; 512GB NVMe SSD",
      "Display: 16-inch display with ultra-smooth 144Hz refresh rate",
      "Design: Sleek metallic chassis with a professional aesthetic",
      "Cooling & Noise: Advanced thermal design for quiet operation"
    ]
  },
  { 
    id: 406, 
    name: "Lenovo Yoga Slim 7 (Intel Core Ultra 5)", 
    price: "₹1,29,991", 
    image: "/images/pcs/real_lenovo_yoga_slim_7.webp", 
    category: "Laptops", 
    brand: "Lenovo", 
    rating: 5.0, 
    reviews: 3, 
    inStock: true, 
    specs: [
      "Processor: Intel Core Ultra 5 (AI-powered machine)",
      "Performance: 16GB RAM; 1TB SSD",
      "Display: 14-inch WUXGA OLED display with stunning color accuracy",
      "Portability: Ultra-portable design weighing only 1.39kg",
      "Battery & Extras: Exceptional battery life with rapid charge support"
    ]
  },
  { 
    id: 407, 
    name: "ASUS Zenbook 14 OLED (UX3405MA)", 
    price: "₹1,09,990", 
    image: "/images/pcs/real_asus_zenbook_14_oled_ux3405ma.webp", 
    category: "Laptops", 
    brand: "ASUS", 
    rating: 4.3, 
    reviews: 11200, 
    inStock: true, 
    specs: [
      "Processor: Intel Core Ultra 5",
      "Performance: 16GB RAM; 1TB SSD",
      "Display: 3K OLED touch display with deep blacks and vibrant colors",
      "Portability: Premium ultra-portable 1.28kg chassis",
      "Battery Life: Massive endurance with up to 18 hours of battery"
    ]
  },
  { 
    id: 409, 
    name: "Lenovo ThinkPad E14", 
    price: "₹1,32,711", 
    image: "/images/pcs/real_lenovo_thinkpad_e14.webp", 
    category: "Laptops", 
    brand: "Lenovo", 
    rating: 4.5, 
    reviews: 218, 
    inStock: true, 
    specs: [
      "Processor: AMD Ryzen 5 7535HS",
      "Performance: 16GB RAM; 1TB SSD",
      "Display: 14-inch WUXGA Anti-glare Display",
      "Durability: MIL-SPEC tested professional workhorse",
      "Security: Discrete TPM 2.0 and ThinkShutter camera privacy"
    ]
  },
  { 
    id: 14, 
    name: "MSI Gaming GF63", 
    price: "Call for Price", 
    image: "/msi_gaming.png", 
    category: "Laptops", 
    brand: "MSI", 
    rating: 4.5, 
    reviews: 310, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i5 (12th Gen)",
      "Performance: 16GB RAM; 512GB SSD",
      "Display: 15.6-inch 144Hz Refresh Rate Display",
      "Graphics: NVIDIA GTX/RTX Graphics",
      "Cooling: Cooler Boost Technology"
    ]
  },
  { 
    id: 15, 
    name: "Dell G15 Gaming", 
    price: "Call for Price", 
    image: "/dell_g15.png", 
    category: "Laptops", 
    brand: "Dell", 
    rating: 4.6, 
    reviews: 180, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i5 (13th Gen)",
      "Performance: 16GB RAM; 1TB SSD",
      "Display: 15.6-inch FHD 120Hz Display",
      "Graphics: NVIDIA RTX Graphics",
      "Cooling: Alienware Command Center & Thermal design"
    ]
  },

  // High-End (Core i7 / Ryzen 7)
  { 
    id: 401, 
    name: "Acer Aspire 15 AS15-42", 
    price: "₹66,999", 
    image: "/images/pcs/real_acer_aspire_15_as15_42.webp", 
    category: "Laptops", 
    brand: "Acer", 
    rating: 4.6, 
    reviews: 145, 
    inStock: true, 
    specs: [
      "Processor: AMD Ryzen 7 7730U (Octa-core)",
      "Performance: 16GB RAM for heavy multitasking; 512GB SSD",
      "Display: 15.6-inch FHD Display for vibrant visuals",
      "Wireless Connectivity: Wi-Fi 6 & Bluetooth 5.2",
      "Plenty of Ports: USB-C, HDMI, and multiple USB-A ports"
    ]
  },
  { 
    id: 404, 
    name: "HP Pavilion 14 (12th Gen Intel Core I7)", 
    price: "Call for Price", 
    image: "/images/pcs/real_hp_pavilion_14.webp", 
    category: "Laptops", 
    brand: "HP", 
    rating: 4.8, 
    reviews: 120, 
    inStock: true, 
    specs: [
      "Processor: 12th Gen Intel Core i7",
      "Performance: 16GB RAM; 512GB SSD for rapid multitasking",
      "Display: 14-inch IPS Micro-edge Display",
      "Security & Convenience: Built-in fingerprint reader",
      "Battery & Charging: Supports Fast Charging, perfect for personal and work needs"
    ]
  },
  { 
    id: 408, 
    name: "Dell 14 Plus 2-in-1", 
    price: "Call for Price", 
    image: "/images/pcs/real_dell_inspiron_14_plus_2_in_1.webp", 
    category: "Laptops", 
    brand: "Dell", 
    rating: 4.5, 
    reviews: 2200, 
    inStock: true, 
    specs: [
      "Processor: AMD Ryzen AI 7 350",
      "Performance: 16GB RAM; 512GB SSD",
      "Display: 14-inch Touchscreen display",
      "Design: Highly versatile 2-in-1 convertible form factor",
      "Rating: Highly acclaimed with an 8.7/10 Expert Rating"
    ]
  },
  { 
    id: 101, 
    name: "ASUS ROG STRIX G15", 
    price: "Call for Price", 
    image: "/asus_rog.png", 
    category: "Laptops", 
    brand: "ASUS", 
    rating: 4.9, 
    reviews: 450, 
    inStock: true, 
    specs: [
      "Processor: AMD Ryzen 7 / Intel Core i7",
      "Performance: 16GB RAM; 1TB SSD",
      "Display: 15.6-inch FHD 300Hz Display",
      "Graphics: High TGP RTX Graphics",
      "Cooling: Liquid Metal Cooling & Aura Sync RGB"
    ]
  },

  // Enthusiast / Ultimate (Core i9 / Ryzen 9)
  { 
    id: 102, 
    name: "Alienware m15 R7", 
    price: "Call for Price", 
    image: "/alienware.png", 
    category: "Laptops", 
    brand: "Alienware", 
    rating: 4.8, 
    reviews: 210, 
    inStock: true, 
    specs: [
      "Processor: Intel Core i9 (12th Gen)",
      "Performance: 32GB RAM; 1TB SSD",
      "Display: 15.6-inch QHD 240Hz Display",
      "Graphics: High-End RTX Graphics",
      "Cooling: Cryo-Tech Cooling & CherryMX Keyboard"
    ]
  }
];
