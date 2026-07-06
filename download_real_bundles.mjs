import fs from 'fs';
import path from 'path';
import google from 'googlethis';

const bundles = [
  { brand: "Dell", filename: "real_dell_bundle.png", query: '"Dell OptiPlex" bundle desktop monitor keyboard mouse transparent png -aio' },
  { brand: "HP", filename: "real_hp_bundle.png", query: '"HP EliteDesk" bundle desktop monitor keyboard mouse transparent png -aio' },
  { brand: "Lenovo", filename: "real_lenovo_bundle.png", query: '"Lenovo ThinkCentre" bundle desktop monitor keyboard mouse transparent png -aio' },
  { brand: "ASUS", filename: "real_asus_bundle.png", query: '"ASUS ExpertCenter" bundle desktop monitor keyboard mouse transparent png -aio' },
  { brand: "Acer", filename: "real_acer_bundle.png", query: '"Acer Veriton" bundle desktop monitor keyboard mouse transparent png -aio' },
  { brand: "Gaming", filename: "real_gaming_bundle.png", query: 'gaming pc bundle desktop monitor keyboard mouse transparent png' }
];

async function downloadImage(url, filepath) {
  try {
    const res = await fetch(url);
    if (!res.ok) return false;
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    // basic check: is it reasonably sized?
    if (buffer.length < 50000) return false; // skip tiny images (logos)
    fs.writeFileSync(filepath, buffer);
    return true;
  } catch (err) {
    return false;
  }
}

async function run() {
  for (const b of bundles) {
    console.log(`Searching for: ${b.brand}...`);
    try {
      const images = await google.image(b.query, { safe: false });
      if (images && images.length > 0) {
        let success = false;
        for (let i = 0; i < Math.min(10, images.length); i++) {
          const url = images[i].url;
          // Ignore highly likely bad urls (icons, logos, small thumbs)
          if (url.includes('logo') || url.includes('icon') || url.includes('250x')) continue;
          
          console.log(`  Trying URL: ${url}`);
          const filepath = path.join(process.cwd(), 'public', 'images', b.filename);
          success = await downloadImage(url, filepath);
          if (success) {
            console.log(`  Successfully downloaded ${b.brand}`);
            break;
          }
        }
      }
    } catch (e) {
      console.error(`  Error:`, e.message);
    }
  }
}

run();
