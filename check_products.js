import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://axdkwoxxwrvtnrksouql.supabase.co';
const supabaseKey = 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkProducts() {
  const { data: products, error } = await supabase.from('products').select('*').limit(1);
  if (error) {
    console.error('Error:', error);
  } else if (products && products.length > 0) {
    console.log('Product Columns:', Object.keys(products[0]));
    console.log('Sample Row:', products[0]);
  } else {
    console.log('No products found.');
  }
}

checkProducts();
