import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { allProducts } from "@/lib/products";

// Use service role key to bypass RLS for seeding if needed, otherwise standard client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  try {
    let insertedCount = 0;

    for (const product of allProducts) {
      // Clean up the price string
      let numericPrice = 0;
      if (product.price && product.price !== "Call for Price") {
        const cleaned = product.price.replace(/[^0-9.]/g, '');
        numericPrice = parseFloat(cleaned) || 0;
      } else {
        // Fallback for "Call for Price"
        numericPrice = 50000; // Arbitrary high default for enterprise gear
      }

      // Calculate cost price as 70% of the numeric price
      const costPrice = numericPrice * 0.7;
      
      // Stock logic: if inStock is true, give it some stock
      const stock = product.inStock ? 25 : 0;

      const { error } = await supabase.from('products').upsert({
        legacy_id: product.id,
        name: product.name,
        brand: product.brand || 'Unknown',
        category: product.category || 'Uncategorized',
        price: numericPrice,
        cost_price: costPrice,
        stock: stock,
        image_url: product.image || ''
      }, { onConflict: 'legacy_id' });

      if (error) {
        console.error(`Failed to insert product ${product.name}:`, error.message);
      } else {
        insertedCount++;
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: `Successfully seeded ${insertedCount} products into Supabase.` 
    });

  } catch (error: unknown) {
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
