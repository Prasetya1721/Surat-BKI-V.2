const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

content = content.replace(
  /\.btn-danger \{[\s\S]*?\}\n\n\.btn-danger:hover \{[\s\S]*?\}/,
  `.btn-danger {
  background: #b91c1c;
  color: #ffffff;
}

.btn-danger:hover {
  background: #991b1b;
  color: #ffffff;
}`
);

fs.writeFileSync('src/index.css', content);
