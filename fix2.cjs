const fs = require('fs');
let content = fs.readFileSync('src/components/LaporanTable.jsx', 'utf8');

const correctTemplate = `const excelTemplate = \`
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: 'Arial', sans-serif; color: #0f172a; }
        </style>
      </head>
      <body>
        <div style="margin-bottom: 15px;">
          <h2 style="color: #003366; margin: 0; padding-bottom: 4px; font-size: 18px;">PT BIRO KLASIFIKASI INDONESIA (PERSERO) — CABANG PONTIANAK</h2>
          <h3 style="color: #1e3a8a; margin: 0; font-size: 14px; font-weight: normal;">REKAPITULASI LAPORAN SURVEI KAPAL</h3>
          <p style="color: #64748b; font-size: 12px; margin-top: 4px;">Tanggal Export: <strong>\${currentDate}</strong> | Total Laporan: <strong>\${filteredData.length} Data</strong></p>
        </div>
        <table style="border-collapse: collapse; width: 100%; font-size: 13px; font-family: Arial, sans-serif;">
          <thead>
            <tr style="background-color: #003366; color: #ffffff; font-weight: bold; text-align: center;">
              <th style="border: 1px solid #001f3f; padding: 10px; width: 50px;">NO.</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 130px;">TANGGAL</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 180px;">NAMA KAPAL</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 180px;">LOKASI SURVEY</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 110px;">NILAI</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 160px;">NAMA SURVEY</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 130px;">NO AGENDA</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 130px;">NO CDA</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 130px;">NO.SO</th>
              <th style="border: 1px solid #001f3f; padding: 10px; width: 130px;">NO.WBS</th>
            </tr>
          </thead>
          <tbody>
            \${rowsHtml}
          </tbody>
        </table>
      </body>
      </html>
\`;`;

const startIdx = content.indexOf('const excelTemplate =');
const endIdx = content.indexOf('    const blob = new Blob([excelTemplate]');
if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) + correctTemplate + '\n    ' + content.substring(endIdx);
  fs.writeFileSync('src/components/LaporanTable.jsx', content);
  console.log('Fixed syntax!');
} else {
  console.log('Failed to find markers.');
}
