const fs = require('fs');

let content = fs.readFileSync('src/components/Sidebar.jsx', 'utf8');

if (!content.includes("id: 'tarif'")) {
  content = content.replace(
    "import { LayoutDashboard, FileCheck, Receipt, BarChart2, Users, Settings, LogOut } from 'lucide-react';",
    "import { LayoutDashboard, FileCheck, Receipt, BarChart2, Users, Settings, LogOut, MapPin } from 'lucide-react';"
  );
  
  content = content.replace(
    "if (role === 'admin' || role === 'kacab' || role === 'finance') {",
    "if (role === 'admin' || role === 'kacab' || role === 'finance') {\n    menuItems.push({\n      id: 'tarif',\n      label: 'Daftar Tarif',\n      icon: MapPin\n    });\n  }\n\n  if (role === 'admin' || role === 'kacab' || role === 'finance') {"
  );
  
  fs.writeFileSync('src/components/Sidebar.jsx', content);
}
