const fs = require('fs');

async function test() {
  const queries = [
    'Acer Aspire 15 AS15-42 laptop transparent background',
    'Dell Inspiron 14 5440 laptop transparent background',
    'Lenovo IdeaPad Slim 3 laptop transparent',
    'HP Pavilion 14 laptop transparent',
    'ASUS Vivobook S16 laptop transparent',
    'Lenovo Yoga Slim 7 laptop transparent',
    'ASUS Zenbook 14 OLED UX3405MA laptop',
    'Dell Inspiron 14 Plus 2-in-1 laptop',
    'Lenovo ThinkPad E14 laptop transparent',
    'MSI Modern 14 laptop',
    'Dell Latitude laptop transparent',
    'HP EliteBook laptop transparent',
    'MSI Gaming GF63 laptop',
    'Dell G15 Gaming laptop',
    'Alienware m15 R7 laptop'
  ];

  const results = {};

  for (const query of queries) {
    try {
      const url = 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query + ' product images');
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } });
      const html = await res.text();
      const matches = [...html.matchAll(/vqd=([^&]+)/g)];
      if (matches.length > 0) {
        const vqd = matches[0][1];
        const imgUrl = 'https://duckduckgo.com/i.js?q=' + encodeURIComponent(query) + '&o=json&vqd=' + vqd;
        const resImg = await fetch(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' }});
        const data = await resImg.json();
        
        const validImages = (data.results || []).filter(img => img.image.endsWith('.png') || img.image.endsWith('.jpg') || img.image.endsWith('.jpeg'));
        
        if (validImages.length > 0) {
          console.log(`${query} -> ${validImages[0].image}`);
          results[query] = validImages[0].image;
        } else {
          console.log(`${query} -> No valid image`);
        }
      }
    } catch (e) {
      console.log(`${query} -> Error: ${e.message}`);
    }
    await new Promise(r => setTimeout(r, 1500));
  }
  
  fs.writeFileSync('image_urls.json', JSON.stringify(results, null, 2));
}
test();
