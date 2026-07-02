/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

async function main() {
  const envFile = fs.readFileSync('.env.local', 'utf8');
  const envs = {};
  envFile.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) envs[parts[0]] = parts.slice(1).join('=').trim();
  });

  const supabaseUrl = envs.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = envs.SUPABASE_SERVICE_ROLE_KEY || envs.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const supabase = createClient(supabaseUrl, supabaseKey);
  
  const gpuId = '11111111-1111-1111-1111-800000000001';
  let { error: err1 } = await supabase.from('products').upsert({
    id: gpuId,
    name: 'NVIDIA GeForce RTX 4070 Founders Edition',
    category: 'Graphic Cards',
    price: 60000,
    stock: 5,
    description: '12GB GDDR6X, Ada Lovelace Architecture, DLSS 3, Ray Tracing'
  });
  if (err1) console.error("Error inserting product:", err1);

  let { error: err2 } = await supabase.from('gaming_setup_components').upsert({
    setup_id: '22222222-2222-2222-2222-100000000001',
    product_id: gpuId,
    component_type: 'Graphic Card'
  });
  if (err2) console.error("Error inserting component:", err2);
  
  const { data } = await supabase.from('gaming_setup_components').select('*').eq('setup_id', '22222222-2222-2222-2222-100000000001');
  console.log("Components count:", data.length);
  console.log("Components:", data.map(d => d.component_type));
}
main();
