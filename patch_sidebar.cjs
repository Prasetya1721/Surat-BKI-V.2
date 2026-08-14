const fs = require('fs');

let content = fs.readFileSync('src/components/Sidebar.jsx', 'utf8');

if (!content.includes("id: 'tarif'")) {
  content = content.replace(
    "import { LayoutDashboard, FileCheck, Receipt, BarChart2, Users, Settings, LogOut } from 'lucide-react';",
    "import { LayoutDashboard, FileCheck, Receipt, BarChart2, Users, Settings, LogOut, MapPin } from 'lucide-react';"
  );
  
  content = content.replace(
    "{ id: 'users', label: 'Manajemen Akun', icon: Users },",
    "{ id: 'tarif', label: 'Daftar Tarif', icon: MapPin },\n    { id: 'users', label: 'Manajemen Akun', icon: Users },"
  );
  
  fs.writeFileSync('src/components/Sidebar.jsx', content);
}
