const fs = require('fs');

const files = [
  'src/components/SuratTugasModal.jsx',
  'src/components/LaporanModal.jsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  if (file.includes('SuratTugasModal')) {
    content = content.replace(
      "const { addSuratTugas, updateSuratTugas, adminSettings } = useData();",
      "const { addSuratTugas, updateSuratTugas, adminSettings, tarifs } = useData();"
    );
    // Replace LOCATION_TARIFFS with tarifs
    content = content.replace(/LOCATION_TARIFFS/g, 'tarifs');
    // Also we might need to handle the initial state carefully if tarifs is empty, but we can assume it's not.
    // However, the initial formData uses LOCATION_TARIFFS.
    content = content.replace(
      /lokasi: tarifs\[0\]\.name,/g,
      "lokasi: tarifs.length > 0 ? tarifs[0].name : '',"
    );
    content = content.replace(
      /tarifDasar: tarifs\[0\]\.rate,/g,
      "tarifDasar: tarifs.length > 0 ? tarifs[0].rate : 0,"
    );
  }
  
  if (file.includes('LaporanModal')) {
    content = content.replace(
      "const { addLaporanSurvei, updateLaporanSurvei, requestEditApproval } = useData();",
      "const { addLaporanSurvei, updateLaporanSurvei, requestEditApproval, tarifs } = useData();"
    );
    content = content.replace(/LOCATION_TARIFFS/g, 'tarifs');
  }
  
  fs.writeFileSync(file, content);
});
