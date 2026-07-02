import SetupBuilder from "@/features/gaming/components/SetupBuilder";
import { Product } from "@/types/schema";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 0; // Disable cache so new components show up

export default async function SetupBuilderPage() {
  const supabase = await createClient();
  // Fetch products that might be used for gaming setups
  const { data: allProducts, error } = await supabase
    .from("products")
    .select("*");

  if (error) {
    console.error("Error fetching products for builder:", error);
  }

  // Categorize them into expected builder categories
  const availableProducts: Record<string, Product[]> = {
    Motherboard: [],
    CPU: [],
    GPU: [],
    RAM: [],
    Monitor: [],
    Keyboard: [],
    Mouse: [],
  };

  if (allProducts) {
    allProducts.forEach((p: Product) => {
      const name = p.name.toLowerCase();
      const cat = p.category?.toLowerCase() || '';

      if (name.includes('motherboard') || cat.includes('motherboard') || name.includes(' z690') || name.includes(' b650') || name.includes(' x670') || name.includes('z790') || name.includes('b550')) {
        availableProducts.Motherboard.push(p);
      } else if (name.includes('cpu') || name.includes('processor') || cat.includes('cpu') || name.includes('core i') || name.includes('ryzen') || name.includes('intel') || name.includes('amd')) {
        availableProducts.CPU.push(p);
      } else if (name.includes('gpu') || name.includes('graphics card') || cat.includes('gpu') || cat.includes('graphic') || name.includes('rtx') || name.includes('rx ') || name.includes('radeon') || name.includes('geforce')) {
        availableProducts.GPU.push(p);
      } else if (name.includes('ram') || name.includes('memory') || cat.includes('ram') || name.includes('ddr4') || name.includes('ddr5') || name.includes('corsair vengeance') || name.includes('g.skill')) {
        availableProducts.RAM.push(p);
      } else if (name.includes('monitor') || cat.includes('monitor') || name.includes('display')) {
        availableProducts.Monitor.push(p);
      } else if (name.includes('keyboard') || cat.includes('keyboard') || name.includes('k100') || name.includes('wooting') || name.includes('g915')) {
        availableProducts.Keyboard.push(p);
      } else if (name.includes('mouse') || cat.includes('mouse') || name.includes('mice') || name.includes('superlight') || name.includes('deathadder') || name.includes('finalmouse')) {
        availableProducts.Mouse.push(p);
      }
    });
  }

  // Always inject premium mock components to ensure plenty of choices in the builder
  availableProducts.Motherboard.push({ id: "mb-mock-1", name: "ASUS ROG STRIX Z790-F Gaming", category: "Motherboard", price: 35000 } as any);
  availableProducts.Motherboard.push({ id: "mb-mock-2", name: "GIGABYTE X670E AORUS MASTER", category: "Motherboard", price: 42000 } as any);
  availableProducts.Motherboard.push({ id: "mb-mock-3", name: "MSI MEG Z790 GODLIKE", category: "Motherboard", price: 95000 } as any);
  
  availableProducts.CPU.push({ id: "cpu-mock-1", name: "Intel Core i9-14900K", category: "CPU", price: 58000 } as any);
  availableProducts.CPU.push({ id: "cpu-mock-2", name: "AMD Ryzen 9 7950X3D", category: "CPU", price: 62000 } as any);
  availableProducts.CPU.push({ id: "cpu-mock-3", name: "Intel Core i7-14700K", category: "CPU", price: 42000 } as any);

  availableProducts.GPU.push({ id: "gpu-mock-1", name: "NVIDIA RTX 4090 SUPRIM X", category: "GPU", price: 185000 } as any);
  availableProducts.GPU.push({ id: "gpu-mock-2", name: "NVIDIA RTX 4080 Super", category: "GPU", price: 95000 } as any);
  availableProducts.GPU.push({ id: "gpu-mock-3", name: "AMD Radeon RX 7900 XTX", category: "GPU", price: 90000 } as any);
  
  availableProducts.RAM.push({ id: "ram-mock-1", name: "Corsair Dominator Titanium 64GB DDR5", category: "RAM", price: 25000 } as any);
  availableProducts.RAM.push({ id: "ram-mock-2", name: "G.Skill Trident Z5 RGB 32GB DDR5", category: "RAM", price: 14000 } as any);

  availableProducts.Monitor.push({ id: "mon-mock-1", name: "Alienware 34 Curved QD-OLED", category: "Monitor", price: 105000 } as any);
  availableProducts.Monitor.push({ id: "mon-mock-2", name: "ASUS ROG Swift 27\" 1440p 240Hz", category: "Monitor", price: 65000 } as any);

  availableProducts.Keyboard.push({ id: "kb-mock-1", name: "Wooting 60HE", category: "Keyboard", price: 18000 } as any);
  availableProducts.Keyboard.push({ id: "kb-mock-2", name: "Corsair K100 RGB", category: "Keyboard", price: 22000 } as any);

  availableProducts.Mouse.push({ id: "ms-mock-1", name: "Finalmouse Starlight Pro", category: "Mouse", price: 25000 } as any);
  availableProducts.Mouse.push({ id: "ms-mock-2", name: "Logitech G Pro X Superlight 2", category: "Mouse", price: 14000 } as any);

  return (
    <main 
      className="min-h-screen pt-24 pb-12 px-6 relative"
      style={{
        backgroundImage: 'linear-gradient(rgba(5, 5, 5, 0.8), rgba(5, 5, 5, 0.95)), url("/images/gaming_hero_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-orbitron uppercase tracking-widest mb-4">
            Custom <span className="text-[var(--color-alienware-cyan)]">Builder</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Select premium components to build your perfect gaming ecosystem. We guarantee 100% compatibility and optimize for maximum airflow.
          </p>
        </div>

        <SetupBuilder availableProducts={availableProducts} />
      </div>
    </main>
  );
}
