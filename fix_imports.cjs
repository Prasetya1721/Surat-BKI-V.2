const fs = require('fs');

const files = [
  'src/components/SuratTugasModal.jsx',
  'src/components/LaporanModal.jsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(
    /import \{ tarifs, calculateHonorFee \} from '\.\.\/utils\/tariffData';/,
    "import { calculateHonorFee } from '../utils/tariffData';"
  );
  content = content.replace(
    /import \{ tarifs \} from '\.\.\/utils\/tariffData';/,
    ""
  );
  fs.writeFileSync(file, content);
});
