

async function test() {
  const query = 'ASUS ROG STRIX Z790-F Gaming motherboard';
  const url = 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent(query + ' product transparent');
  
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    }
  });
  
  const html = await res.text();
  const matches = [...html.matchAll(/u=([^&]+)/g)];
  if (matches.length > 0) {
    console.log(decodeURIComponent(matches[0][1]));
  } else {
    console.log("No match");
  }
}
test();
