const fs = require('fs');
let content = fs.readFileSync('src/components/LaporanTable.jsx', 'utf8');

const theadOld = `          <thead>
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

const theadNew = `          <thead>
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

content = content.replace(theadOld, theadNew);
content = content.replace('<td colSpan="12" className="table-empty">', '<td colSpan="8" className="table-empty">');

const trStart = content.indexOf('<tr key={item.id}>');
const trEnd = content.indexOf('                    <td style={{ textAlign: \'right\' }}>', trStart);

const originalTr = `<tr key={item.id}>
                    <td className="hide-on-mobile">
                      <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        {item.id}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, color: '#1e3a8a' }}>
                        <Anchor size={15} color="#1e3a8a" />
                        <span>{vesselName}</span>
                      </div>
                    </td>
                    <td style={{ maxWidth: '240px' }}>
                      {linkedSurat ? (
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--accent-primary)' }}>
                            {linkedSurat.nomor}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {linkedSurat.perihal}
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Tanpa Surat Tugas</span>
                      )}
                    </td>
                    <td className="hide-on-mobile">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <User size={14} color="var(--text-secondary)" />
                        <span style={{ fontWeight: 600 }}>{item.petugas}</span>
                      </div>
                    </td>
                    <td className="hide-on-tablet">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem' }}>
                        <Calendar size={13} color="var(--text-muted)" />
                        <span>{formatDateIndo(item.tglLapor)}</span>
                      </div>
                    </td>
                    <td style={{ maxWidth: '320px' }}>
                      <div
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--text-primary)',
                          background: 'var(--bg-main)',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          lineHeight: '1.4'
                        }}
                      >
                        {item.hasil}
                      </div>
                    </td>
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
`;

content = content.substring(0, trStart) + originalTr + content.substring(trEnd);
fs.writeFileSync('src/components/LaporanTable.jsx', content);
