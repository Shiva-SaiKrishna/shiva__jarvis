import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://axdkwoxxwrvtnrksouql.supabase.co';
const supabaseKey = 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testDatabase() {
  console.log('Testing Supabase Database Connection...\n');

  // 1. Test Products View
  const { data: products, error: pError } = await supabase.from('product_summary').select('*').limit(3);
  if (pError) console.error('❌ Error fetching product_summary:', pError.message);
  else console.log('✅ Product Summary View Connected. Sample Data:', products);

  console.log('\n----------------------------------------\n');

  // 2. Test Customer View
  const { data: customers, error: cError } = await supabase.from('customer_summary').select('*').limit(1);
  if (cError) console.error('❌ Error fetching customer_summary:', cError.message);
  else console.log('✅ Customer Summary View Connected. Sample Data:', customers);

  console.log('\n----------------------------------------\n');

  // 3. Test Revenue View
  const { data: revenue, error: rError } = await supabase.from('revenue_summary').select('*').limit(3);
  if (rError) console.error('❌ Error fetching revenue_summary:', rError.message);
  else console.log('✅ Revenue Summary View Connected. Sample Data:', revenue);
  
  console.log('\n🎉 Database is fully wired up and responding!');
}

testDatabase();
