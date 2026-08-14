const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

// Change .btn-secondary to match the image (Solid #64748B)
content = content.replace(
  /\.btn-secondary \{[\s\S]*?\}\n\n\.btn-secondary:hover \{[\s\S]*?\}/,
  `.btn-secondary {
  background: var(--accent-secondary);
  color: #ffffff;
  border-color: transparent;
}

.btn-secondary:hover {
  background: #475569;
  color: #ffffff;
}

.btn-outline {
  background: transparent;
  color: var(--text-primary);
  border-color: var(--border-color-strong);
}

.btn-outline:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent-primary);
}`
);

fs.writeFileSync('src/index.css', content);
