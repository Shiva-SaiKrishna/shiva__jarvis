import { Product } from "@/types/schema";

export interface GamingSetup {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme: string;
  images: string[];
  videoUrl?: string;
  performanceScore: number;
  estimatedFps: Record<string, number>;
  basePrice: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  
  // Relations
  components?: GamingSetupComponent[];
  reviews?: GamingSetupReview[];
}

export interface GamingSetupComponent {
  id: string;
  setupId: string;
  productId: string;
  componentType: string;
  isOptional: boolean;
  createdAt: string;

  // Joined product details
  product?: Product;
}

export interface GamingSetupReview {
  id: string;
  setupId: string;
  userId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface SetupBuilderState {
  selectedComponents: Record<string, Product | null>;
  totalPrice: number;
  estimatedFps: Record<string, number>;
  performanceScore: number;
  powerDraw: number;
}
