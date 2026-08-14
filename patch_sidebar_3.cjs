const fs = require('fs');

let content = fs.readFileSync('src/components/Sidebar.jsx', 'utf8');

if (!content.includes("id: 'tarif'")) {
  content = content.replace(
    "if (role === 'admin') {",
    "if (role === 'admin' || role === 'kacab' || role === 'finance') {\n    menuItems.push({\n      id: 'tarif',\n      label: 'Daftar Tarif',\n      icon: MapPin\n    });\n  }\n\n  if (role === 'admin') {"
  );
  
  fs.writeFileSync('src/components/Sidebar.jsx', content);
}
