const puppeteer = require('puppeteer');
const fs = require('fs');

async function scrapeImages() {
  const laptops = [
    'Acer Aspire One A114-45 pure silver laptop white background'
  ];

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const results = {};

  for (const query of laptops) {
    try {
      const url = `https://www.bing.com/images/search?q=${encodeURIComponent(query)}&form=HDRSC2&first=1`;
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      
      // Wait for the first image
      await page.waitForSelector('img.mimg', { timeout: 5000 });
      
      // Get the src of the first few images to find a valid one
      const imgSrcs = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img.mimg'));
        return imgs.map(img => img.src || img.getAttribute('data-src')).filter(Boolean);
      });

      if (imgSrcs.length > 0) {
        results[query] = imgSrcs[0];
        console.log(`Found: ${query} -> ${imgSrcs[0].substring(0, 50)}...`);
      } else {
        console.log(`No results for ${query}`);
      }
    } catch (e) {
      console.log(`Error on ${query}: ${e.message}`);
    }
  }

  await browser.close();
  fs.writeFileSync('real_laptop_images.json', JSON.stringify(results, null, 2));
}

scrapeImages();
