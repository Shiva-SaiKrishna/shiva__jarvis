import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://axdkwoxxwrvtnrksouql.supabase.co';
const supabaseKey = 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkProducts() {
  const { data: products } = await supabase.from('products').select('id, name, category');
  console.log('Available Products:', products);
}

checkProducts();
