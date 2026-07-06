import fs from 'fs';
import google from 'googlethis';

async function run() {
  const query = '"desktop bundle" OR "desktop pc with monitor" OR "full pc setup" monitor keyboard mouse tower png transparent white background';
  console.log(`Searching for: ${query}`);
  try {
    const images = await google.image(query, { safe: false });
    if (images && images.length > 0) {
      let md = '# Image Results\n\n';
      for (let i = 0; i < Math.min(50, images.length); i++) {
        const url = images[i].url;
        md += `## Image ${i+1}\n`;
        md += `![img ${i+1}](${url})\n`;
        md += `URL: ${url}\n\n`;
      }
      fs.writeFileSync('image_gallery.md', md);
      console.log('Gallery written to image_gallery.md');
    }
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}
run();
