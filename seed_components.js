const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const envFile = fs.readFileSync('.env.local', 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    env[match[1]] = match[2].replace(/["']/g, '').trim();
  }
});

const supabaseUrl = env['NEXT_PUBLIC_SUPABASE_URL'];
const supabaseKey = env['SUPABASE_SERVICE_ROLE_KEY'] || env['NEXT_PUBLIC_SUPABASE_ANON_KEY'];

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const components = [
    // Motherboards
    {
      name: 'ASUS ROG Maximus Z790 Hero',
      description: 'Intel Z790 ATX motherboard with 20+1 power stages, DDR5',
      price: 65000,
      stock: 10,
      category: 'Components',
      compatibility_metadata: { socketType: 'LGA1700', ramType: 'DDR5' }
    },
    {
      name: 'MSI MAG B650 TOMAHAWK WIFI',
      description: 'AMD B650 ATX motherboard, DDR5, PCIe 4.0',
      price: 22000,
      stock: 15,
      category: 'Components',
      compatibility_metadata: { socketType: 'AM5', ramType: 'DDR5' }
    },
    // CPUs
    {
      name: 'Intel Core i9-13900K',
      description: '24 cores (8 P-cores + 16 E-cores) 36M Cache, up to 5.8 GHz',
      price: 55000,
      stock: 20,
      category: 'Components',
      compatibility_metadata: { socketType: 'LGA1700', wattage: 253 }
    },
    {
      name: 'AMD Ryzen 7 7800X3D',
      description: '8-Core, 16-Thread Desktop Processor',
      price: 42000,
      stock: 25,
      category: 'Components',
      compatibility_metadata: { socketType: 'AM5', wattage: 120 }
    },
    // GPUs
    {
      name: 'NVIDIA GeForce RTX 4090 Founders Edition',
      description: '24GB GDDR6X, Ada Lovelace Architecture',
      price: 180000,
      stock: 5,
      category: 'Components',
      compatibility_metadata: { wattage: 450 }
    },
    {
      name: 'ASUS TUF Gaming Radeon RX 7900 XTX',
      description: '24GB GDDR6, AMD RDNA 3',
      price: 110000,
      stock: 8,
      category: 'Components',
      compatibility_metadata: { wattage: 355 }
    },
    // RAM
    {
      name: 'Corsair Vengeance RGB DDR5 32GB (2x16GB)',
      description: '6000MHz C36 Memory Kit',
      price: 12500,
      stock: 40,
      category: 'Components',
      compatibility_metadata: { ramType: 'DDR5' }
    },
    {
      name: 'G.Skill Trident Z5 RGB 64GB (2x32GB)',
      description: 'DDR5 6400MHz CL32',
      price: 28000,
      stock: 15,
      category: 'Components',
      compatibility_metadata: { ramType: 'DDR5' }
    }
  ];

  for (const comp of components) {
    const { data, error } = await supabase.from('products').insert([comp]);
    if (error) {
      console.error('Error inserting', comp.name, error);
    } else {
      console.log('Inserted', comp.name);
    }
  }
  console.log('Done seeding components.');
}
main();
