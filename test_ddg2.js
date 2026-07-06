const { image_search } = require('duckduckgo-images-api');
const fs = require('fs');

async function main() {
  const laptops = [
    'Acer Aspire 15 AS15-42 laptop white background',
    'Dell Inspiron 14 5440 laptop white background',
    'Lenovo IdeaPad Slim 3 laptop white background',
    'HP Pavilion 14 laptop white background',
    'ASUS Vivobook S16 laptop white background',
    'Lenovo Yoga Slim 7 laptop white background',
    'ASUS Zenbook 14 OLED UX3405MA laptop white background',
    'Dell Inspiron 14 Plus 2-in-1 laptop white background',
    'Lenovo ThinkPad E14 laptop white background'
  ];

  const results = {};

  for (const query of laptops) {
    try {
      const res = await image_search({ query, moderate: true, iterations: 1 });
      if (res && res.length > 0) {
        const valid = res.filter(r => r.image && (r.image.endsWith('.jpg') || r.image.endsWith('.png') || r.image.endsWith('.jpeg')));
        if (valid.length > 0) {
          results[query] = valid[0].image;
          console.log(`Found: ${query} -> ${valid[0].image}`);
        } else {
          results[query] = res[0].image;
          console.log(`Found fallback: ${query} -> ${res[0].image}`);
        }
      } else {
        console.log(`No results for ${query}`);
      }
    } catch (e) {
      console.log(`Error on ${query}: ${e.message}`);
    }
  }

  fs.writeFileSync('real_laptop_images.json', JSON.stringify(results, null, 2));
}

main();
