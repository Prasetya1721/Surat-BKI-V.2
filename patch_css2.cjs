const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

if (!content.includes('.btn-tertiary')) {
  content = content.replace(
    ".btn-danger {",
    ".btn-tertiary {\n  background: var(--accent-tertiary);\n  color: #ffffff;\n}\n\n.btn-tertiary:hover {\n  background: #059669;\n}\n\n.btn-danger {"
  );
  
  content = content.replace(
    ".btn-danger {",
    ".btn-danger {\n  background: #b91c1c;\n  color: #ffffff;\n  border-color: #b91c1c;\n}\n/*" // just a trick to comment out the old if needed, wait, regex is safer.
  );
}
fs.writeFileSync('src/index.css', content);
