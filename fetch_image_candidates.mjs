import fs from 'fs';
import google from 'googlethis';

const pcs = [
  { id: 110, name: "Dell OptiPlex 7000 Tower", query: "Dell OptiPlex 7000 Tower desktop PC front view white background" },
  { id: 111, name: "Dell Precision 3660 Workstation", query: "Dell Precision 3660 Workstation desktop white background" },
  { id: 112, name: "Dell Vostro 3910 MT", query: "Dell Vostro 3910 MT desktop tower white background" },
  { id: 113, name: "HP ProDesk 400 G7 Microtower", query: "HP ProDesk 400 G7 Microtower desktop white background" },
  { id: 114, name: "HP Z2 Tower G9 Workstation", query: "HP Z2 Tower G9 Workstation desktop white background" },
  { id: 115, name: "HP Elite Mini 800 G9", query: "HP Elite Mini 800 G9 desktop mini white background" },
  { id: 116, name: "Lenovo ThinkStation P360 Tower", query: "Lenovo ThinkStation P360 Tower desktop white background" },
  { id: 117, name: "Lenovo V50s Small Form Factor", query: "Lenovo V50s Small Form Factor desktop white background" },
  { id: 118, name: "Lenovo ThinkCentre Neo 50s", query: "Lenovo ThinkCentre Neo 50s desktop white background" },
  { id: 119, name: "ASUS ProArt Station PD5", query: "ASUS ProArt Station PD5 desktop white background" },
  { id: 120, name: "ASUS ExpertCenter D7", query: "ASUS ExpertCenter D7 desktop tower white background" },
  { id: 121, name: "Acer Veriton M200", query: "Acer Veriton M200 desktop tower white background" },
  { id: 122, name: "Intel NUC 13 Pro Kit", query: "Intel NUC 13 Pro Kit mini pc white background" },
  { id: 123, name: "Dell OptiPlex 3000 Micro", query: "Dell OptiPlex 3000 Micro desktop white background" },
  { id: 124, name: "MSI PRO DP21", query: "MSI PRO DP21 mini pc white background" },
];

async function run() {
  const results = {};
  for (const pc of pcs) {
    console.log(`Searching for: ${pc.name}...`);
    try {
      const images = await google.image(pc.query, { safe: false });
      if (images && images.length > 0) {
        results[pc.name] = images.slice(0, 15).map(img => img.url);
      }
    } catch (e) {
      console.error(`  Search error for ${pc.name}:`, e.message);
    }
    await new Promise(r => setTimeout(r, 2000));
  }
  fs.writeFileSync('image_candidates.json', JSON.stringify(results, null, 2));
  console.log("Done. Saved to image_candidates.json");
}

run();
