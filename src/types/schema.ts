export interface Order {
  id: string;

  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };

  products: {
    productId: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    subtotal: number;
  }[];

  totalItems: number;

  pricing: {
    subtotal: number;
    discount: number;
    tax: number;
    shippingCharge: number;
    totalAmount: number;
  };

  payment: {
    method: "COD" | "UPI" | "Card" | "NetBanking";
    status: "Pending" | "Paid" | "Failed" | "Refunded";
    transactionId?: string;
  };

  shipping: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    trackingId?: string;
    latitude?: number | null;
    longitude?: number | null;
  };

  orderStatus:
    | "Pending"
    | "Processing"
    | "Shipped"
    | "Delivered"
    | "Cancelled";

  createdAt: string;
  updatedAt: string;
}

export interface CompatibilityMetadata {
  wattage?: number;
  socketType?: string;
  ramType?: string;
  psuRequirement?: number;
  formFactor?: string;
}

export interface Product {
  id: string;

  name: string;
  slug: string;
  description: string;

  category: string;
  brand: string;

  images: string[];

  pricing: {
    costPrice: number;
    sellingPrice: number;
    discountPercentage: number;
  };

  inventory: {
    stock: number;
    lowStockThreshold: number;
    sku: string;
  };

  sales: {
    unitsSold: number;
    revenueGenerated: number;
  };

  ratings: {
    averageRating: number;
    totalReviews: number;
  };

  status: "Active" | "Inactive" | "OutOfStock";

  featured: boolean;

  compatibilityMetadata?: CompatibilityMetadata;

  createdAt: string;
  updatedAt: string;
}
