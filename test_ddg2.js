const fs = require('fs');
const html = fs.readFileSync('ddg_out.html', 'utf8');
const match = html.match(/src="\/\/external-content\.duckduckgo\.com\/iu\/\?u=([^&"]+)/);
console.log(match ? decodeURIComponent(match[1]) : 'no img');
