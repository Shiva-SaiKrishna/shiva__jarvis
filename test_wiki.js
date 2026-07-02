const names = [
  "ASUS ROG STRIX Z790-F Gaming",
  "GIGABYTE X670E AORUS MASTER",
  "MSI MEG Z790 GODLIKE",
  "Intel Core i9-14900K",
  "AMD Ryzen 9 7950X3D",
  "Intel Core i7-14700K",
  "NVIDIA RTX 4090 SUPRIM X",
  "NVIDIA RTX 4080 Super",
  "AMD Radeon RX 7900 XTX",
  "Corsair Dominator Titanium 64GB DDR5",
  "G.Skill Trident Z5 RGB 32GB DDR5",
  "Alienware 34 Curved QD-OLED",
  "ASUS ROG Swift 27 1440p 240Hz",
  "Wooting 60HE",
  "Corsair K100 RGB",
  "Finalmouse Starlight Pro",
  "Logitech G Pro X Superlight 2"
];

async function run() {
  for (const name of names) {
    const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&generator=search&gsrsearch=' + encodeURIComponent(name) + '&gsrlimit=1&pithumbsize=500';
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.query && data.query.pages) {
        const pages = Object.values(data.query.pages);
        if (pages[0].thumbnail) {
          console.log(name, "->", pages[0].thumbnail.source);
        } else {
          console.log(name, "-> NO IMAGE");
        }
      } else {
        console.log(name, "-> NO RESULT");
      }
    } catch(e) {
      console.log(name, "-> ERROR");
    }
  }
}
run();
