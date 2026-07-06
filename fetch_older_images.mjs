import fs from 'fs';
import path from 'path';
import google from 'googlethis';

const pcs = [
  { id: 8, name: "Dell OptiPlex", filename: "dell_optiplex_original.png", query: "Dell OptiPlex pc png transparent" },
  { id: 9, name: "HP EliteDesk", filename: "hp_elitedesk_original.png", query: "HP EliteDesk pc png transparent" },
  { id: 10, name: "Lenovo ThinkCentre", filename: "lenovo_thinkcentre_original.png", query: "Lenovo ThinkCentre pc png transparent" },
  { id: 104, name: "Lenovo ThinkCentre M70q", filename: "lenovo_thinkcentre_m70q.png", query: "Lenovo ThinkCentre M70q pc png transparent" },
  { id: 105, name: "ASUS ExpertCenter D5", filename: "asus_expertcenter_d5.png", query: "ASUS ExpertCenter D5 pc png transparent" },
  { id: 107, name: "Acer Predator Orion 7000", filename: "acer_predator_orion.png", query: "Acer Predator Orion 7000 pc png transparent" },
  { id: 108, name: "Custom AMD Ryzen 9 Workstation", filename: "amd_ryzen_workstation.png", query: "gaming workstation pc png transparent" },
  { id: 109, name: "MSI PRO DP130", filename: "msi_pro_dp130.png", query: "MSI PRO DP130 pc png transparent" }
];

async function downloadImage(url, filepath) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${res.statusText}`);
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(filepath, buffer);
    return true;
  } catch (err) {
    console.error(`Error downloading ${url}:`, err.message);
    return false;
  }
}

async function run() {
  for (const pc of pcs) {
    console.log(`Searching for: ${pc.name}...`);
    try {
      const images = await google.image(pc.query, { safe: false });
      if (images && images.length > 0) {
        let success = false;
        // try first 5 results
        for (let i = 0; i < Math.min(5, images.length); i++) {
          const url = images[i].url;
          console.log(`  Trying URL ${i+1}: ${url}`);
          const filepath = path.join(process.cwd(), 'public', 'images', pc.filename);
          // ensure directory exists
          if (!fs.existsSync(path.dirname(filepath))) {
             fs.mkdirSync(path.dirname(filepath), { recursive: true });
          }
          success = await downloadImage(url, filepath);
          if (success) {
            console.log(`  Successfully downloaded to ${pc.filename}`);
            break;
          }
        }
        if (!success) console.log(`  Failed to download any image for ${pc.name}`);
      } else {
        console.log(`  No results found for ${pc.name}`);
      }
    } catch (e) {
      console.error(`  Search error for ${pc.name}:`, e.message);
    }
    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 2000));
  }
}

run();
