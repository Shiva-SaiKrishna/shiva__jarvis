import { Order, Product } from "@/types/schema";
import { allProducts as rawProducts } from "./products";

/**
 * Transforms a legacy static product into the new enterprise schema.
 */
export function adaptProduct(legacyProduct: any): Product {
  // Extract number from "Call for Price" or ₹ strings, default to 15000 if not found
  let sellingPrice = 15000;
  if (typeof legacyProduct.price === 'string' && legacyProduct.price.includes('₹')) {
    sellingPrice = parseInt(legacyProduct.price.replace(/[^0-9]/g, '')) || 15000;
  }

  return {
    id: legacyProduct.id.toString(),
    name: legacyProduct.name,
    slug: legacyProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    description: legacyProduct.specs?.join(". ") || "Premium quality product.",
    category: legacyProduct.category || "Uncategorized",
    brand: legacyProduct.brand || "Generic",
    images: [legacyProduct.image || "/placeholder.png"],
    pricing: {
      costPrice: sellingPrice * 0.7, // Mocked 30% margin
      sellingPrice: sellingPrice,
      discountPercentage: 0,
    },
    inventory: {
      stock: legacyProduct.inStock ? Math.floor(Math.random() * 50) + 10 : 0, // Mocked stock
      lowStockThreshold: 5,
      sku: `SKU-${legacyProduct.id}-${legacyProduct.brand?.substring(0,3).toUpperCase() || 'GEN'}`
    },
    sales: {
      unitsSold: Math.floor(Math.random() * 500),
      revenueGenerated: Math.floor(Math.random() * 500) * sellingPrice,
    },
    ratings: {
      averageRating: legacyProduct.rating || 4.5,
      totalReviews: legacyProduct.reviews || 0,
    },
    status: legacyProduct.inStock ? "Active" : "OutOfStock",
    featured: legacyProduct.badge === "Bestseller",
    createdAt: new Date(2023, 0, 1).toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * The unified product catalog transformed to the new schema.
 * Note: In a real app, this would be fetched from Supabase.
 */
export const adaptedProducts: Product[] = rawProducts.map(adaptProduct);

/**
 * Transforms a raw Supabase order record into the new enterprise schema.
 */
export function adaptOrder(rawOrder: any): Order {
  
  // Try to parse out the name/address from the legacy "delivery_address" field
  // Legacy format: "Customer: Name | Phone: 123 | Address: 123 St"
  let customerName = "Guest User";
  let phone = "N/A";
  let address = rawOrder.delivery_address || "";

  if (address.includes("Customer:")) {
    const matchName = address.match(/Customer:\s*([^|]+)/);
    if (matchName) customerName = matchName[1].trim();

    const matchPhone = address.match(/Phone:\s*([^|]+)/);
    if (matchPhone) phone = matchPhone[1].trim();

    const matchAddr = address.match(/Address:\s*(.+)/);
    if (matchAddr) address = matchAddr[1].trim();
  }

  // Parse items
  const products = (rawOrder.order_items || []).map((item: any) => {
    // Find the product details from our catalog if possible
    const catalogItem = adaptedProducts.find(p => p.id === item.product_id.toString());
    
    return {
      productId: item.product_id.toString(),
      name: catalogItem?.name || `Product ID ${item.product_id}`,
      image: catalogItem?.images[0] || "/placeholder.png",
      price: item.price_at_time || 0,
      quantity: item.quantity || 1,
      subtotal: (item.price_at_time || 0) * (item.quantity || 1)
    };
  });

  const totalItems = products.reduce((acc: number, p: any) => acc + p.quantity, 0);

  // Mock a status based on creation time for visual variety
  const ageInHours = (new Date().getTime() - new Date(rawOrder.created_at).getTime()) / (1000 * 60 * 60);
  let status: Order["orderStatus"] = "Delivered";
  if (ageInHours < 24) status = "Pending";
  else if (ageInHours < 48) status = "Processing";
  else if (ageInHours < 72) status = "Shipped";

  return {
    id: rawOrder.id,
    customer: {
      id: rawOrder.customer_id || "guest",
      name: customerName,
      email: "customer@example.com", // Legacy didn't store email in order table
      phone: phone,
    },
    products: products,
    totalItems: totalItems || 1,
    pricing: {
      subtotal: rawOrder.total_amount || 0,
      discount: 0,
      tax: (rawOrder.total_amount || 0) * 0.18, // 18% GST mock
      shippingCharge: 0,
      totalAmount: rawOrder.total_amount || 0,
    },
    payment: {
      method: address.includes("IN-STORE") ? "COD" : "UPI",
      status: "Paid",
    },
    shipping: {
      address: address,
      city: "Nizamabad", // Defaulting based on store location
      state: "Telangana",
      pincode: "503003",
    },
    orderStatus: status,
    createdAt: rawOrder.created_at,
    updatedAt: rawOrder.created_at,
  };
}
