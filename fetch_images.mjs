import fs from 'fs';
import path from 'path';
import google from 'googlethis';

const pcs = [
  { id: 110, name: "Dell OptiPlex 7000 Tower", filename: "dell_optiplex_7000.png", query: "Dell OptiPlex 7000 Tower front png transparent" },
  { id: 111, name: "Dell Precision 3660 Workstation", filename: "dell_precision_3660.png", query: "Dell Precision 3660 Workstation png transparent" },
  { id: 112, name: "Dell Vostro 3910 MT", filename: "dell_vostro_3910.png", query: "Dell Vostro 3910 MT tower png transparent" },
  { id: 113, name: "HP ProDesk 400 G7 Microtower", filename: "hp_prodesk_400.png", query: "HP ProDesk 400 G7 Microtower png transparent" },
  { id: 114, name: "HP Z2 Tower G9 Workstation", filename: "hp_z2_tower.png", query: "HP Z2 Tower G9 Workstation png transparent" },
  { id: 115, name: "HP Elite Mini 800 G9", filename: "hp_elite_mini.png", query: "HP Elite Mini 800 G9 mini pc png transparent" },
  { id: 116, name: "Lenovo ThinkStation P360 Tower", filename: "lenovo_thinkstation_p360.png", query: "Lenovo ThinkStation P360 Tower png transparent" },
  { id: 117, name: "Lenovo V50s Small Form Factor", filename: "lenovo_v50s.png", query: "Lenovo V50s Small Form Factor png transparent" },
  { id: 118, name: "Lenovo ThinkCentre Neo 50s", filename: "lenovo_neo_50s.png", query: "Lenovo ThinkCentre Neo 50s png transparent" },
  { id: 119, name: "ASUS ProArt Station PD5", filename: "asus_proart_pd5.png", query: "ASUS ProArt Station PD5 png transparent" },
  { id: 120, name: "ASUS ExpertCenter D7", filename: "asus_expertcenter_d7.png", query: "ASUS ExpertCenter D7 png transparent" },
  { id: 121, name: "Acer Veriton M200", filename: "acer_veriton_m200.png", query: "Acer Veriton M200 tower png transparent" },
  { id: 122, name: "Intel NUC 13 Pro Kit", filename: "intel_nuc_13.png", query: "Intel NUC 13 Pro Kit png transparent" },
  { id: 123, name: "Dell OptiPlex 3000 Micro", filename: "dell_optiplex_3000_micro.png", query: "Dell OptiPlex 3000 Micro png transparent" },
  { id: 124, name: "MSI PRO DP21", filename: "msi_pro_dp21.png", query: "MSI PRO DP21 mini pc png transparent" },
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
