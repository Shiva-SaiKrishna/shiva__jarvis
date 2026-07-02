const fs = require('fs');
const html = fs.readFileSync('ddg_out.html', 'utf8');
const matches = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)];
console.log(matches.slice(0, 5).map(m => m[1]));
