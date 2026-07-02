import { Product } from "@/types/schema";
import { createClient } from "@/lib/supabase/client";

export const gamingAnalytics = {
  async trackView(setupId: string, userId?: string) {
    try {
      const supabase = createClient();
      await supabase.from("gaming_setup_views").insert({
        setup_id: setupId,
        user_id: userId || null,
        user_agent: navigator.userAgent
      });
    } catch (error) {
      console.error("Failed to track view:", error);
    }
  },

  async trackClick(setupId: string, productId: string, userId?: string) {
    try {
      const supabase = createClient();
      await supabase.from("gaming_setup_clicks").insert({
        setup_id: setupId,
        product_id: productId,
        user_id: userId || null
      });
    } catch (error) {
      console.error("Failed to track click:", error);
    }
  },

  async trackBuild(components: Record<string, Product | null>, totalPrice: number, estimatedWattage: number, isCompatible: boolean, userId?: string) {
    try {
      const supabase = createClient();
      const sessionId = typeof window !== 'undefined' ? localStorage.getItem('builder_session_id') || Math.random().toString(36).substring(7) : null;
      if (typeof window !== 'undefined' && !localStorage.getItem('builder_session_id')) {
        localStorage.setItem('builder_session_id', sessionId!);
      }

      await supabase.from("gaming_setup_builds").insert({
        user_id: userId || null,
        session_id: sessionId,
        components_json: components,
        total_price: totalPrice,
        estimated_wattage: estimatedWattage,
        is_compatible: isCompatible
      });
    } catch (error) {
      console.error("Failed to track build:", error);
    }
  }
};
