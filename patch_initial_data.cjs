const fs = require('fs');
let content = fs.readFileSync('src/utils/initialData.js', 'utf8');

content = content.replace(
  "isCito: true,",
  "isCito: true,\n    nilai: 'Rp 2.500.000',\n    noCda: 'CDA-1029',\n    noWbs: 'WBS-8812',\n    agenda: 'AG-9122',"
);
content = content.replace(
  "isCito: false,",
  "isCito: false,\n    nilai: 'Rp 1.750.000',\n    noCda: 'CDA-1030',\n    noWbs: 'WBS-8813',\n    agenda: 'AG-9123',"
);

fs.writeFileSync('src/utils/initialData.js', content);
