const fs = require('fs');

let content = fs.readFileSync('src/App.jsx', 'utf8');

if (!content.includes('TarifTable')) {
  content = content.replace(
    "import { SettingsTab } from './components/SettingsTab';",
    "import { SettingsTab } from './components/SettingsTab';\nimport { TarifTable } from './components/TarifTable';"
  );
  
  content = content.replace(
    "{activeTab === 'users' && <UserManagementTable />}",
    "{activeTab === 'users' && <UserManagementTable />}\n          {activeTab === 'tarif' && <TarifTable />}"
  );
  
  fs.writeFileSync('src/App.jsx', content);
}
