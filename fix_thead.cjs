const fs = require('fs');
let content = fs.readFileSync('src/components/LaporanTable.jsx', 'utf8');

const theadOld = `          <thead>
            <tr>
              <th className="hide-on-mobile">ID Laporan</th>
              <th>Nama Kapal (Vessel)</th>
              <th>Surat Tugas Terkait</th>
              <th className="hide-on-mobile">Marine Surveyor</th>
              <th className="hide-on-tablet">Tgl Pelaporan</th>
              <th>Temuan & Hasil Inspeksi</th>
              <th>Status Workflow</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>`;

const theadNew = `          <thead>
            <tr>
              <th style={{ width: '50px' }}>NO.</th>
              <th>TANGGAL</th>
              <th>NAMA KAPAL</th>
              <th>LOKASI SURVEY</th>
              <th>NILAI</th>
              <th>NAMA SURVEY</th>
              <th>NO AGENDA</th>
              <th>NO CDA</th>
              <th>NO.SO</th>
              <th>NO.WBS</th>
              <th>STATUS</th>
              <th style={{ textAlign: 'right' }}>AKSI</th>
            </tr>
          </thead>`;

content = content.replace(theadOld, theadNew);
// Also fix colSpan="8" to colSpan="12"
content = content.replace('<td colSpan="8" className="table-empty">', '<td colSpan="12" className="table-empty">');

fs.writeFileSync('src/components/LaporanTable.jsx', content);
console.log('Fixed thead!');
