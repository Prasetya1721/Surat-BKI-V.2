const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

const additionalCSS = `
.btn-icon.primary { background: var(--accent-primary); color: white; }
.btn-icon.primary:hover { background: var(--accent-primary-hover); }

.btn-icon.secondary { background: var(--accent-secondary); color: white; }
.btn-icon.secondary:hover { background: #475569; }

.btn-icon.tertiary { background: var(--accent-tertiary); color: white; }
.btn-icon.tertiary:hover { background: #059669; }

.btn-icon.danger { background: #b91c1c; color: white; }
.btn-icon.danger:hover { background: #991b1b; }
`;

content = content.replace('.btn-icon {', additionalCSS + '\n.btn-icon {\n  display: inline-flex; align-items: center; justify-content: center;');

fs.writeFileSync('src/index.css', content);
