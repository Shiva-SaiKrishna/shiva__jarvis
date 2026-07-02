import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://axdkwoxxwrvtnrksouql.supabase.co';
const supabaseKey = 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz';
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkProductsSchema() {
  const { data, error } = await supabase.rpc('get_products_schema'); // This doesn't exist
  // Let's just do an empty insert and see the error, or query the REST API directly.
  const { error: e2 } = await supabase.from('products').insert({});
  console.log('Error on empty insert:', e2);
}

checkProductsSchema();
