const fs = require('fs');
let content = fs.readFileSync('src/components/LaporanTable.jsx', 'utf8');

// fix backtick issue
content = content.replace('      </html>`\n    `;', '      </html>\n    `;');

fs.writeFileSync('src/components/LaporanTable.jsx', content);
