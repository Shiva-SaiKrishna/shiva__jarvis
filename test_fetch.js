const { createClient } = require('@supabase/supabase-js');
const supabaseUrl = 'https://axdkwoxxwrvtnrksouql.supabase.co';
const supabaseKey = 'sb_publishable_Qg4wKsCeZ6OhwI02uIfUMA_LcQl0BUz';
const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  const { data: setups, error } = await supabase
    .from("products")
    .select("*")
    .ilike("category", "%Gaming%")
    .order("created_at", { ascending: false });
  console.log("Found setups:", setups ? setups.length : 0);
  if (setups) {
    const budget = setups.filter(s => {
      const price = typeof s.price === 'string' ? parseFloat(s.price.replace(/[^\d.]/g, "")) || 150000 : Number(s.price);
      return price < 100000;
    });
    console.log("Budget setups:", budget.length);
  }
}
run();
