const fs = require('fs');
const https = require('https');
const path = require('path');

async function processImages() {
  const data = JSON.parse(fs.readFileSync('real_laptop_images.json', 'utf-8'));
  const outDir = path.join(__dirname, 'public', 'images', 'pcs');
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  for (const [query, url] of Object.entries(data)) {
    // simplified name
    const shortName = query.split(' laptop')[0].toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_');
    
    if (url.startsWith('data:image/')) {
      // it's base64
      const matches = url.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
      if (matches) {
        const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
        const buffer = Buffer.from(matches[2], 'base64');
        const filename = `real_${shortName}.${ext}`;
        fs.writeFileSync(path.join(outDir, filename), buffer);
        console.log(`Saved ${filename}`);
      }
    } else if (url.startsWith('http')) {
      // it's a URL
      const ext = url.split('.').pop().split('?')[0].split('&')[0];
      const validExt = ['jpg', 'png', 'webp', 'jpeg'].includes(ext.toLowerCase()) ? ext : 'jpg';
      const filename = `real_${shortName}.${validExt}`;
      const dest = path.join(outDir, filename);
      
      await new Promise((resolve, reject) => {
        https.get(url, (res) => {
          if (res.statusCode === 200) {
            const file = fs.createWriteStream(dest);
            res.pipe(file);
            file.on('finish', () => {
              file.close();
              console.log(`Downloaded ${filename}`);
              resolve();
            });
          } else {
            console.log(`Failed to download ${filename}: ${res.statusCode}`);
            resolve();
          }
        }).on('error', (err) => {
          console.log(`Error downloading ${filename}: ${err.message}`);
          resolve();
        });
      });
    }
  }
}

processImages();
