const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

const responsiveCSS = `
/* Table Responsiveness */
.table-responsive {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

@media (max-width: 768px) {
  .hide-on-mobile {
    display: none !important;
  }
}
@media (max-width: 1024px) {
  .hide-on-tablet {
    display: none !important;
  }
}
`;

if (!content.includes('.hide-on-mobile')) {
  content += '\n' + responsiveCSS;
  fs.writeFileSync('src/index.css', content);
}
