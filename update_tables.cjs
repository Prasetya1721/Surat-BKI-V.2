const fs = require('fs');

const files = [
  'src/components/SuratTugasTable.jsx',
  'src/components/KwitansiTable.jsx',
  'src/components/LaporanTable.jsx',
  'src/components/UserManagementTable.jsx'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace all icon button variants to use the new simple classes
    content = content.replace(/className="btn btn-primary btn-icon btn-sm"/g, 'className="btn-icon primary"');
    content = content.replace(/className="btn btn-secondary btn-icon btn-sm"/g, 'className="btn-icon secondary"');
    content = content.replace(/className="btn btn-danger btn-icon btn-sm"/g, 'className="btn-icon danger"');
    
    fs.writeFileSync(file, content);
  }
});
