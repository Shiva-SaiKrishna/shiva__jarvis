import { Product } from "@/types/schema";

export interface CompatibilityReport {
  isCompatible: boolean;
  warnings: string[];
  errors: string[];
  totalWattage: number;
  recommendedPsuWattage: number;
}

export function validateSetupCompatibility(components: Record<string, Product | null>): CompatibilityReport {
  const report: CompatibilityReport = {
    isCompatible: true,
    warnings: [],
    errors: [],
    totalWattage: 0,
    recommendedPsuWattage: 0
  };

  const selectedProducts = Object.values(components).filter(Boolean) as Product[];
  if (selectedProducts.length === 0) return report;

  let motherboardSocket = "";
  let motherboardRamType = "";
  let cpuSocket = "";
  let psuWattage = 0;
  let totalSystemWattage = 0;

  // 1. Extract metadata and calculate wattage
  selectedProducts.forEach(product => {
    const meta = product.compatibilityMetadata || {};
    
    // Fallback logic for wattage if metadata is missing
    let componentWattage = meta.wattage || 0;
    const nameLower = product.name.toLowerCase();
    
    if (componentWattage === 0) {
      if (product.category === "CPU") {
        if (nameLower.includes("i9") || nameLower.includes("ryzen 9")) componentWattage = 250;
        else if (nameLower.includes("i7") || nameLower.includes("ryzen 7")) componentWattage = 150;
        else componentWattage = 100;
      } else if (product.category === "GPU") {
        if (nameLower.includes("4090") || nameLower.includes("7900 xtx")) componentWattage = 450;
        else if (nameLower.includes("4080") || nameLower.includes("7900 xt")) componentWattage = 320;
        else if (nameLower.includes("4070") || nameLower.includes("7800")) componentWattage = 220;
        else componentWattage = 150;
      } else if (product.category === "Motherboard") {
        componentWattage = 40;
      } else if (product.category === "RAM") {
        componentWattage = 10; // Per stick approx, keeping it simple
      }
    }

    totalSystemWattage += componentWattage;

    if (product.category === "Motherboard") {
      if (meta.socketType) motherboardSocket = meta.socketType;
      if (meta.ramType) motherboardRamType = meta.ramType;
    }

    if (product.category === "CPU" && meta.socketType) {
      cpuSocket = meta.socketType;
    }

    if (product.category === "Power Supply") {
      // For PSU, we parse the wattage from the name if metadata is missing
      if (meta.wattage) {
        psuWattage = meta.wattage;
      } else {
        const match = nameLower.match(/(\d{3,4})w/);
        if (match) psuWattage = parseInt(match[1]);
        else psuWattage = 850; // Fallback PSU size
      }
    }
    
    // Some GPUs have explicit psuRequirements
    if (meta.psuRequirement && meta.psuRequirement > report.recommendedPsuWattage) {
      report.recommendedPsuWattage = meta.psuRequirement;
    }
  });

  report.totalWattage = totalSystemWattage;

  // 2. Validate Socket Compatibility
  if (motherboardSocket && cpuSocket && motherboardSocket !== cpuSocket) {
    report.isCompatible = false;
    report.errors.push(`CPU Socket (${cpuSocket}) does not match Motherboard Socket (${motherboardSocket}).`);
  }

  // 3. Validate RAM Compatibility
  const ramProducts = selectedProducts.filter(p => p.category === "RAM");
  ramProducts.forEach(ram => {
    if (ram.compatibilityMetadata?.ramType && motherboardRamType) {
      if (ram.compatibilityMetadata.ramType !== motherboardRamType) {
        report.isCompatible = false;
        report.errors.push(`RAM Type (${ram.compatibilityMetadata.ramType}) does not match Motherboard (${motherboardRamType}).`);
      }
    }
  });

  // 4. Validate Power Constraints
  // A standard rule of thumb is Total Wattage * 1.5 for recommended PSU, unless a component specifies higher.
  const calculatedRecommendedPsu = Math.max(report.recommendedPsuWattage, totalSystemWattage * 1.5);
  report.recommendedPsuWattage = calculatedRecommendedPsu;

  if (psuWattage > 0) {
    if (psuWattage < totalSystemWattage) {
      report.isCompatible = false;
      report.errors.push(`Selected Power Supply (${psuWattage}W) is insufficient for Total System Wattage (${totalSystemWattage}W).`);
    } else if (psuWattage < calculatedRecommendedPsu) {
      report.warnings.push(`Selected Power Supply (${psuWattage}W) is below the recommended safety margin (${calculatedRecommendedPsu}W).`);
    }
  } else {
    // If no PSU selected but they have high power parts
    if (totalSystemWattage > 0) {
      report.warnings.push(`Estimated system wattage is ${totalSystemWattage}W. Recommended PSU: ${Math.ceil(calculatedRecommendedPsu)}W+`);
    }
  }

  return report;
}
