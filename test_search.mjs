import google from 'googlethis';

async function run() {
  const query = "Dell OptiPlex desktop with monitor and keyboard mouse transparent png";
  console.log(`Searching for: ${query}`);
  const images = await google.image(query, { safe: false });
  if (images && images.length > 0) {
    for (let i = 0; i < Math.min(5, images.length); i++) {
      console.log(`URL ${i+1}: ${images[i].url}`);
    }
  }
}
run();
