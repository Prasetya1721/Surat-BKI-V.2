const fs = require('fs');

let content = fs.readFileSync('src/components/LaporanTable.jsx', 'utf8');

// We need to update the Excel export
const excelRowMapStart = content.indexOf('const rowsHtml = filteredData');
const excelRowMapEnd = content.indexOf('.join(\'\');', excelRowMapStart) + '.join(\'\');'.length;

const newExcelRowMap = `const rowsHtml = filteredData
      .map((item, index) => {
        const bgClass = index % 2 === 0 ? 'background-color: #ffffff;' : 'background-color: #f8fafc;';
        const nilaiFormatted = (item.tiketHotelValue || 0) + (item.biayaTiket || 0) > 0 
          ? ((item.tiketHotelValue || 0) + (item.biayaTiket || 0)).toLocaleString('id-ID')
          : '-';
        return \`
          <tr style="\${bgClass}">
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">\${index + 1}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">\${formatDateIndo(item.tglLapor || item.tglMulai)}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px; font-weight: bold; color: #003366;">\${item.namaKapal || '-'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${item.lokasi || '-'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${nilaiFormatted}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${item.jenisSurvey || '-'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${item.noAgenda || '-'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${item.noCda || '-'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${item.noOrder || '-'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">\${item.noWbs || '-'}</td>
          </tr>
        \`;
      })
      .join('');`;

content = content.substring(0, excelRowMapStart) + newExcelRowMap + content.substring(excelRowMapEnd);


const excelTemplateStart = content.indexOf('const excelTemplate = `');
const excelTemplateEnd = content.indexOf('    `;\n\n    const blob = new Blob([excelTemplate]');

const newExcelTemplate = `const excelTemplate = \`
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
\``;

content = content.substring(0, excelTemplateStart) + newExcelTemplate + content.substring(excelTemplateEnd);


// Now update the JSX Table Headers
const jsxTheadStart = content.indexOf('<thead>', content.indexOf('<div className="table-responsive">'));
const jsxTheadEnd = content.indexOf('</thead>', jsxTheadStart) + '</thead>'.length;

const newJsxThead = `<thead>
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
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>`;

content = content.substring(0, jsxTheadStart) + newJsxThead + content.substring(jsxTheadEnd);


// Now update the JSX Table Body Row Mapping
const tbodyMapStart = content.indexOf('filteredData.map((item) => {');
const tbodyMapEnd = content.indexOf('                  </tr>', tbodyMapStart) + '                  </tr>'.length;

// Note: I will map it with index to provide the NO. value
const tbodyMapFixedStart = content.indexOf('filteredData.map((item) => {');
content = content.substring(0, tbodyMapFixedStart) + 'filteredData.map((item, index) => {' + content.substring(tbodyMapFixedStart + 'filteredData.map((item) => {'.length);

const trStart = content.indexOf('<tr key={item.id}>', tbodyMapFixedStart);

const newTrContent = `<tr key={item.id}>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        {index + 1}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem' }}>
                        <Calendar size={13} color="var(--text-muted)" />
                        <span>{formatDateIndo(item.tglLapor || item.tglMulai)}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, color: '#1e3a8a' }}>
                        <Anchor size={15} color="#1e3a8a" />
                        <span>{item.namaKapal || '-'}</span>
                      </div>
                    </td>
                    <td>{item.lokasi || '-'}</td>
                    <td>
                      {(item.tiketHotelValue || 0) + (item.biayaTiket || 0) > 0 
                        ? ((item.tiketHotelValue || 0) + (item.biayaTiket || 0)).toLocaleString('id-ID')
                        : '-'}
                    </td>
                    <td>{item.jenisSurvey || '-'}</td>
                    <td>{item.noAgenda || '-'}</td>
                    <td>{item.noCda || '-'}</td>
                    <td>{item.noOrder || '-'}</td>
                    <td>{item.noWbs || '-'}</td>
                    <td>
                      <button
                        onClick={() => handleStatusAdvance(item)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                        title="Klik untuk memperbarui status laporan"
                      >
                        <span className={\`badge \${getStatusBadgeClass(item.status)}\`}>
                          <span className="badge-dot" />
                          {item.status}
                        </span>
                      </button>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                        <button
                          className="btn-icon secondary"
                          onClick={() => handleOpenPrint(item)}
                          title="Cetak / Download PDF Laporan"
                        >
                          <Printer size={15} color="var(--accent-primary)" />
                        </button>
                        {canApprove && item.status !== 'Disetujui' && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleApprove(item)}
                            title="Setujui Laporan Ini"
                            style={{ background: '#10b981', borderColor: '#10b981' }}
                          >
                            <Check size={14} />
                            <span>Setujui</span>
                          </button>
                        )}
                        {canEditLaporan && (
                          <>
                            {role === 'surveyor' && isEditWindowExpired(item.tglLapor) && !item.isUnlockedByAdmin ? (
                              item.editRequested ? (
                                <span
                                  className="badge"
                                  style={{
                                    background: 'rgba(245, 158, 11, 0.15)',
                                    color: '#d97706',
                                    border: '1px solid rgba(245, 158, 11, 0.3)',
                                    fontSize: '0.725rem',
                                    padding: '0.3rem 0.55rem',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.3rem'
                                  }}
                                  title="Permintaan edit telah dikirim ke Admin. Menunggu persetujuan."
                                >
                                  <Clock size={13} />
                                  <span>Menunggu Approval Admin</span>
                                </span>
                              ) : (
                                <button
                                  className="btn-icon secondary"
                                  onClick={() => handlePromptRequestEdit(item)}
                                  title="Batas waktu edit mandiri (2 hari) telah berakhir. Klik untuk Minta Izin Edit ke Admin"
                                >
                                  <Lock size={15} color="#d97706" />
                                </button>
                              )
                            ) : (
                              <button
                                className="btn-icon secondary"
                                onClick={() => handleEditClick(item)}
                                title="Ubah Laporan"
                              >
                                <Edit size={15} color="var(--accent-primary)" />
                              </button>
                            )}
                            <button
                              className="btn-icon danger"
                              onClick={() => handleDeleteLaporan(item.id)}
                              title="Hapus Laporan"
                            >
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>`;

content = content.substring(0, trStart) + newTrContent + content.substring(tbodyMapEnd);

fs.writeFileSync('src/components/LaporanTable.jsx', content);
console.log('LaporanTable patched successfully.');
