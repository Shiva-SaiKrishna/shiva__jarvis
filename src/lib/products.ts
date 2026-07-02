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
    specs: ["Semi-value counting", "UV/MG detection", "High speed processing", "Compact design"]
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
    specs: ["Mixed denomination counting", "Advanced counterfeit detection", "Touch screen interface", "Sort by denomination"]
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
    specs: ["Heavy duty processing", "Multi-currency support", "Dust cover included"]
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
    specs: ["Basic note counting", "Fake note alarm", "Batching function"]
  },

  { 
    id: 24, 
    name: "Dell Inspiron 15 Laptop", 
    price: "Call for Price", 
    category: "Laptops", 
    brand: "Dell", 
    image: "/dell_inspiron.png",
    rating: 4.7,
    reviews: 210,
    inStock: true,
    specs: ["15.6 inch FHD Display", "Intel Core i5 12th Gen", "16GB RAM, 512GB SSD", "Windows 11 Home"]
  },
  { 
    id: 25, 
    name: "HP Pavilion 15 Laptop", 
    price: "Call for Price", 
    category: "Laptops", 
    brand: "HP", 
    image: "/hp_pavilion.png",
    rating: 4.6,
    reviews: 185,
    inStock: true,
    specs: ["15.6 inch IPS Display", "AMD Ryzen 5", "16GB RAM, 512GB SSD", "Backlit Keyboard"]
  },
  { 
    id: 26, 
    name: "Lenovo IdeaPad Slim 3", 
    price: "Call for Price", 
    category: "Laptops", 
    brand: "Lenovo", 
    image: "/lenovo_ideapad.png",
    rating: 4.5,
    reviews: 132,
    inStock: true,
    specs: ["15.6 inch Anti-glare Display", "Intel Core i3 11th Gen", "8GB RAM, 512GB SSD", "Lightweight design"]
  },
  { 
    id: 27, 
    name: "MSI Modern 14 Laptop", 
    price: "Call for Price", 
    category: "Laptops", 
    brand: "MSI", 
    image: "/msi_modern_14.png",
    rating: 4.4,
    reviews: 95,
    inStock: true,
    specs: ["14 inch FHD Display", "Intel Core i5 12th Gen", "8GB RAM, 512GB SSD", "Ultra-thin chassis"]
  },
  { 
    id: 28, 
    name: "Acer Aspire 5 Laptop", 
    price: "Call for Price", 
    category: "Laptops", 
    brand: "Acer", 
    image: "/acer_aspire.png",
    rating: 4.3,
    reviews: 78,
    inStock: true,
    specs: ["15.6 inch IPS Display", "Intel Core i5 12th Gen", "8GB RAM, 512GB SSD", "Aluminum top cover"]
  },
  { 
    id: 8, 
    name: "DELL OPTIPLEX DESKTOP", 
    price: "Call for Price", 
    category: "Desktops", 
    brand: "Dell", 
    image: "/dell_optiplex_v2.png",
    rating: 4.8,
    reviews: 320,
    inStock: true,
    specs: ["Intel Core i5/i7 Options", "Compact Form Factor", "Enterprise Grade Security", "Windows 11 Pro"]
  },
  { 
    id: 9, 
    name: "HP ELITEDESK DESKTOP", 
    price: "Call for Price", 
    category: "Desktops", 
    brand: "HP", 
    image: "/hp_elitedesk_v2.png",
    rating: 4.7,
    reviews: 245,
    inStock: true,
    specs: ["Intel Core i5/i7 Options", "Microtower design", "Tool-less chassis", "HP Wolf Security"]
  },
  { 
    id: 10, 
    name: "LENOVO THINKCENTRE DESKTOP", 
    price: "Call for Price", 
    category: "Desktops", 
    brand: "Lenovo", 
    image: "/lenovo_thinkcentre_v2.png",
    rating: 4.9,
    reviews: 180,
    inStock: true,
    specs: ["Intel Core i5/i7 Options", "Tiny/SFF form factors", "MIL-SPEC tested", "ThinkShield security"]
  },
  { id: 11, name: "Dell Latitude (Imported) i5/i7", price: "Call for Price", image: "/dell_latitude.png", category: "Laptops", brand: "Dell", rating: 4.6, reviews: 150, inStock: true, specs: ["Imported Refurbished", "Business Class Build", "Extended Battery Life"] },
  { id: 12, name: "HP EliteBook (Imported) i5/i7", price: "Call for Price", image: "/hp_elitebook.png", category: "Laptops", brand: "HP", rating: 4.7, reviews: 190, inStock: true, specs: ["Imported Refurbished", "Premium Aluminum Chassis", "Bang & Olufsen Audio"] },
  { id: 13, name: "Lenovo ThinkPad (Imported)", price: "Call for Price", image: "/lenovo_thinkpad.png", category: "Laptops", brand: "Lenovo", rating: 4.8, reviews: 220, inStock: true, specs: ["Imported Refurbished", "Legendary Keyboard", "Spill-resistant design"] },
  { id: 14, name: "MSI Gaming GF63", price: "Call for Price", image: "/msi_gaming.png", category: "Laptops", brand: "MSI", rating: 4.5, reviews: 310, inStock: true, specs: ["NVIDIA GTX/RTX Graphics", "144Hz Refresh Rate", "Cooler Boost Technology"] },
  { id: 15, name: "Dell G15 Gaming", price: "Call for Price", image: "/dell_g15.png", category: "Laptops", brand: "Dell", rating: 4.6, reviews: 180, inStock: true, specs: ["NVIDIA RTX Graphics", "Alienware Command Center", "Thermal design"] },
  { id: 101, name: "ASUS ROG STRIX G15", price: "Call for Price", image: "/asus_rog.png", category: "Laptops", brand: "ASUS", rating: 4.9, reviews: 450, inStock: true, specs: ["Liquid Metal Cooling", "Aura Sync RGB", "High TGP RTX Graphics"] },
  { id: 102, name: "Alienware m15 R7", price: "Call for Price", image: "/alienware.png", category: "Laptops", brand: "Alienware", rating: 4.8, reviews: 210, inStock: true, specs: ["Cryo-Tech Cooling", "CherryMX Keyboard", "Premium Build Quality"] },
  
  { id: 4, name: "CP Plus 2.4MP Dome Camera", price: "₹1,200", image: "/cpplus_dome_camera.png", category: "CCTV", brand: "CP Plus", rating: 4.5, reviews: 320, inStock: true, specs: ["2.4 Megapixel Image Sensor", "IR Range up to 20m", "Day/Night Vision"] },
  { id: 41, name: "Hikvision 2MP Bullet Camera", price: "Call for Price", image: "/hikvision_bullet_camera.png", category: "CCTV", brand: "Hikvision", rating: 4.6, reviews: 280, inStock: true, specs: ["2 Megapixel Output", "Weatherproof IP66", "IR Range up to 30m"] },
  { id: 42, name: "CP Plus 4 Channel DVR", price: "Call for Price", image: "/cpplus_4ch_dvr.png", category: "CCTV", brand: "CP Plus", rating: 4.7, reviews: 150, inStock: true, specs: ["4 Channel HD Recording", "Mobile App Support", "Up to 6TB HDD Support"] },
  { id: 43, name: "Dahua 8 Channel NVR", price: "Call for Price", image: "/dahua_8ch_nvr.png", category: "CCTV", brand: "Dahua", rating: 4.8, reviews: 110, inStock: true, specs: ["8 Channel IP Camera Support", "4K Decoding", "Smart H.265+ Compression"] },
  { id: 44, name: "True View 4MP IP Camera", price: "Call for Price", image: "/trueview_ip_camera.png", category: "CCTV", brand: "True View", rating: 4.4, reviews: 85, inStock: true, specs: ["4 Megapixel Resolution", "PoE Support", "Motion Detection"] },
  { id: 45, name: "ActivePixel Wi-Fi PTZ Camera", price: "Call for Price", image: "/activepixel_ptz_camera.png", category: "CCTV", brand: "ActivePixel", rating: 4.5, reviews: 130, inStock: true, specs: ["360 Degree Pan/Tilt", "Wi-Fi Connectivity", "Two-way Audio"] },
  
  { id: 16, name: "Fingers Wireless Mouse", price: "₹450", image: "/fingers_wireless_mouse.png", category: "Accessories", brand: "Fingers", rating: 4.2, reviews: 450, inStock: true, specs: ["2.4GHz Wireless", "Ergonomic Design", "Long Battery Life"] },
  { id: 17, name: "Gaming Keyboard RGB", price: "₹1,200", image: "/gaming_keyboard_rgb.png", category: "Accessories", brand: "Generic", rating: 4.4, reviews: 230, inStock: true, specs: ["RGB Backlighting", "Mechanical Feel", "Anti-ghosting keys"] },
  { id: 21, name: "CyberPower 1000VA UPS", price: "Call for Price", image: "/cyberpower_1000va_ups.png", category: "Accessories", brand: "CyberPower", rating: 4.7, reviews: 140, inStock: true, specs: ["1000VA / 600W Capacity", "Automatic Voltage Regulation", "Overload Protection"] },
  
  { id: 1001, name: "The Cyberdeck V1", price: "₹1,45,000", image: "/images/gaming_hero_bg.png", category: "Gaming Setups", brand: "Custom Build", rating: 5.0, reviews: 45, inStock: true, specs: ["RTX 4070", "Ryzen 7", "Cyberpunk Neon Theme"] },
  { id: 1002, name: "Nebula Streamer", price: "₹3,20,000", image: "/images/gaming_hero_bg.png", category: "Gaming Setups", brand: "Custom Build", rating: 4.9, reviews: 89, inStock: true, specs: ["RTX 4080 Super", "Core i9", "Dual Monitor Setup"] },
  { id: 1003, name: "Esports Pro", price: "₹1,85,000", image: "/asus_rog.png", category: "Gaming Setups", brand: "Custom Build", rating: 4.8, reviews: 112, inStock: true, specs: ["360Hz Display", "Zero Input Lag", "Stealth Aesthetic"] },
  
  { id: 3, name: "HP LaserJet Pro M126nw", price: "₹18,200", image: "/hp_laserjet_m126nw.png", category: "Printers", brand: "HP", rating: 4.8, reviews: 520, inStock: true, specs: ["Print, Copy, Scan", "Wireless connectivity", "Up to 20 ppm speed", "Mobile printing capability"] },
  { id: 29, name: "Canon Pixma G3000", price: "₹14,500", image: "/canon_pixma_g3000.png", category: "Printers", brand: "Canon", rating: 4.6, reviews: 340, inStock: true, specs: ["InkTank System", "Print, Scan, Copy", "Wi-Fi enabled", "High page yield"] },
  { id: 30, name: "HP Original Toner 88A", price: "₹4,200", image: "/hp_88a_toner.png", category: "Printers", brand: "HP", rating: 4.9, reviews: 890, inStock: true, specs: ["Original HP Cartridge", "Approx. 1500 pages yield", "Sharp black text"] },
  { id: 31, name: "Epson 003 Ink Bottle (Black)", price: "₹650", image: "/epson_003_ink.png", category: "Printers", brand: "Epson", rating: 4.8, reviews: 620, inStock: true, specs: ["Original Epson Ink", "65ml volume", "High yield formulation"] },
  { id: 32, name: "Brother TN-2365 Toner Cartridge", price: "₹3,800", image: "/brother_tn2365_toner.png", category: "Printers", brand: "Brother", rating: 4.7, reviews: 210, inStock: true, specs: ["Original Brother Cartridge", "Approx. 2600 pages yield", "Consistent quality"] },
  { id: 33, name: "Canon NPG-59 Toner Black", price: "₹2,500", image: "/canon_npg59_toner.png", category: "Printers", brand: "Canon", rating: 4.6, reviews: 150, inStock: true, specs: ["Copier Toner", "High volume printing", "Reliable performance"] }
];
