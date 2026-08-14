const fs = require('fs');

let content = fs.readFileSync('src/context/DataContext.jsx', 'utf8');

content = content.replace(
  "        adminSettings,\n        updateAdminSettings\n      }}",
  "        adminSettings,\n        updateAdminSettings,\n        tarifs,\n        addTarif,\n        updateTarif,\n        deleteTarif\n      }}"
);

fs.writeFileSync('src/context/DataContext.jsx', content);
