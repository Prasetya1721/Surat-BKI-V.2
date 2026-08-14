const fs = require('fs');
let content = fs.readFileSync('src/components/TarifTable.jsx', 'utf8');

content = content.replace(/className="btn-icon"/g, 'className="btn-icon secondary"');
content = content.replace(/className="btn-icon btn-icon-danger"/g, 'className="btn-icon danger"');
// Wait, the edit button should be secondary or primary?
// Let's make Edit secondary (gray) and Delete danger (red), matching the image (it has a gray box with shapes, red box with trash).
content = content.replace(/className="btn-icon secondary secondary-danger"/g, 'className="btn-icon danger"');

fs.writeFileSync('src/components/TarifTable.jsx', content);
