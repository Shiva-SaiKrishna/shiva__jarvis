import fs from 'fs';
import path from 'path';
import google from 'googlethis';

async function downloadImage(url, filepath) {
  try {
    const res = await fetch(url);
    if (!res.ok) return false;
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    if (buffer.length < 50000) return false;
    fs.writeFileSync(filepath, buffer);
    return true;
  } catch (err) {
    return false;
  }
}

async function run() {
  const query = '"HP EliteDesk" bundle desktop monitor keyboard mouse transparent png -aio';
  console.log(`Searching for HP...`);
  try {
    const images = await google.image(query, { safe: false });
    if (images && images.length > 0) {
      for (let i = 0; i < Math.min(10, images.length); i++) {
        const url = images[i].url;
        if (url.includes('logo') || url.includes('icon') || url.includes('250x')) continue;
        console.log(`  Trying URL: ${url}`);
        const filepath = path.join(process.cwd(), 'public', 'images', 'real_hp_bundle.png');
        if (await downloadImage(url, filepath)) {
          console.log(`  Successfully downloaded HP`);
          break;
        }
      }
    }
  } catch (e) {
    console.error(`  Error:`, e.message);
  }
}
run();
