const fs = require('fs');
const files = [
  'src/app/admin/orders/page.tsx',
  'src/app/admin/customers/page.tsx',
  'src/app/admin/gaming-setups/page.tsx',
  'src/app/admin/products/page.tsx',
  'src/app/admin/page.tsx'
];
files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    content = content.replace(/>?/g, '>{\"\u20B9\"}');
    content = content.replace(/>-?/g, '>-{\"\u20B9\"}');
    content = content.replace(/>\?/g, '>{\"\u20B9\"}');
    
    content = content.replace(/?\{/g, '{\"\u20B9\"}{');
    content = content.replace(/\?\{/g, '{\"\u20B9\"}{');
    
    content = content.replace(/\`?\$\{/g, '\`{\"\u20B9\"}\${');
    content = content.replace(/\`\?\$\{/g, '\`{\"\u20B9\"}\${');
    
    content = content.replace(/Selling Price \(\?\)/g, 'Selling Price ({\"\u20B9\"})');
    content = content.replace(/Selling Price \(?\)/g, 'Selling Price ({\"\u20B9\"})');
    content = content.replace(/Price \(\?\)/g, 'Price ({\"\u20B9\"})');
    content = content.replace(/Price \(?\)/g, 'Price ({\"\u20B9\"})');
    
    content = content.replace(/\"Revenue\" \? \"\?\" : \"\"/g, '\"Revenue\" ? \"{\\"\u20B9\\"}\" : \"\"');
    
    fs.writeFileSync(file, content, 'utf8');
  }
});
