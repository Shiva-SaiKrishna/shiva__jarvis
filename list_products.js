const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const env = {};
fs.readFileSync('.env.local', 'utf8').split('\n').forEach(line => {
  const m = line.match(/^([^=]+)=(.*)$/);
  if (m) env[m[1].trim()] = m[2].trim().replace(/['"]/g, '');
});

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

(async () => {
  const { data: products, error } = await supabase.from('products').select('id, name, category');
  if (error) {
    console.error(error);
    return;
  }
  
  console.log(`Total products: ${products.length}`);
  console.log(products.map(p => `${p.category}: ${p.name}`).join('\n'));
})();
