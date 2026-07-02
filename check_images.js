const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const envFile = fs.readFileSync('.env.local', 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) env[match[1]] = match[2].replace(/[\"']/g, '').trim();
});
const supabase = createClient(env['NEXT_PUBLIC_SUPABASE_URL'], env['NEXT_PUBLIC_SUPABASE_ANON_KEY']);
supabase.from('products').select('name, images').then(res => {
  console.log("Error:", res.error);
  if (res.data) console.log(JSON.stringify(res.data.filter(p => p.name.includes('Logitech') || p.name.includes('Razer')), null, 2));
});
