const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://axdkwoxxwrvtnrksouql.supabase.co', 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz');
async function run() {
  const { data, error } = await supabase.from('order_items').select('*').limit(1);
  console.log('Order Items Columns:', data ? Object.keys(data[0] || {}) : null);
}
run();
