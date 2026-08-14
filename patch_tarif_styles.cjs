const fs = require('fs');
let content = fs.readFileSync('src/components/TarifTable.jsx', 'utf8');

content = content.replace(/backgroundColor: 'transparent',?/g, '');
content = content.replace(/color: 'var\(--text-main\)'/g, '');

fs.writeFileSync('src/components/TarifTable.jsx', content);
