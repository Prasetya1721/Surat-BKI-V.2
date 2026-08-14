const fs = require('fs');

function patchTable(file, patches) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    patches.forEach(patch => {
      content = content.replace(patch.search, patch.replace);
    });
    fs.writeFileSync(file, content);
  }
}

// SuratTugasTable.jsx
patchTable('src/components/SuratTugasTable.jsx', [
  { search: '<th>Nomor Surat</th>', replace: '<th className="hide-on-mobile">Nomor Surat</th>' },
  { search: '<th>Perihal / Jenis Survei</th>', replace: '<th className="hide-on-tablet">Perihal / Jenis Survei</th>' },
  { search: '<th>Class Surveyor</th>', replace: '<th className="hide-on-mobile">Class Surveyor</th>' },
  { search: '<th>Periode Tanggal</th>', replace: '<th className="hide-on-mobile">Periode Tanggal</th>' },
  { search: /<td>\s*<span style={{ fontWeight: 700, color: 'var\(--accent-primary\)' }}>\s*\{item.nomor\}\s*<\/span>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <span style={{ fontWeight: 700, color: \'var(--accent-primary)\' }}>\n                      {item.nomor}\n                    </span>\n                  </td>' },
  { search: /<td style={{ maxWidth: '260px' }}>\s*<div style={{ fontWeight: 600 }}>\{item.perihal\}<\/div>/, replace: '<td className="hide-on-tablet" style={{ maxWidth: \'260px\' }}>\n                    <div style={{ fontWeight: 600 }}>{item.perihal}</div>' },
  { search: /<td>\s*<div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var\(--text-secondary\)', fontWeight: 600 }}>\s*<User size={14} \/>\s*<span>\{item.petugas\}<\/span>\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <div style={{ display: \'flex\', alignItems: \'center\', gap: \'0.4rem\', color: \'var(--text-secondary)\', fontWeight: 600 }}>\n                      <User size={14} />\n                      <span>{item.petugas}</span>\n                    </div>\n                  </td>' },
  { search: /<td>\s*<div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>\s*<Calendar size={14} color="var\(--text-muted\)" \/>\s*<span>\{formatDateIndo\(item.tglMulai\)\} - \{formatDateIndo\(item.tglSelesai\)\}<\/span>\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <div style={{ display: \'flex\', alignItems: \'center\', gap: \'0.4rem\', fontSize: \'0.85rem\' }}>\n                      <Calendar size={14} color="var(--text-muted)" />\n                      <span>{formatDateIndo(item.tglMulai)} - {formatDateIndo(item.tglSelesai)}</span>\n                    </div>\n                  </td>' }
]);

// KwitansiTable.jsx
patchTable('src/components/KwitansiTable.jsx', [
  { search: '<th>ID Kwitansi</th>', replace: '<th className="hide-on-mobile">ID Kwitansi</th>' },
  { search: '<th>Kategori Tarif</th>', replace: '<th className="hide-on-tablet">Kategori Tarif</th>' },
  { search: '<th>Tgl Bayar</th>', replace: '<th className="hide-on-mobile">Tgl Bayar</th>' },
  { search: /<td>\s*<span style={{ fontWeight: 700, color: 'var\(--text-muted\)', fontSize: '0.85rem' }}>\s*\{item.id\}\s*<\/span>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <span style={{ fontWeight: 700, color: \'var(--text-muted)\', fontSize: \'0.85rem\' }}>\n                      {item.id}\n                    </span>\n                  </td>' },
  { search: /<td>\s*<div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var\(--bg-main\)', padding: '0.25rem 0.65rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 600, color: 'var\(--text-secondary\)' }}>\s*<MapPin size={13} \/>\s*\{item.kategoriLokasi\}\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-tablet">\n                    <div style={{ display: \'inline-flex\', alignItems: \'center\', gap: \'0.4rem\', background: \'var(--bg-main)\', padding: \'0.25rem 0.65rem\', borderRadius: \'4px\', fontSize: \'0.85rem\', fontWeight: 600, color: \'var(--text-secondary)\' }}>\n                      <MapPin size={13} />\n                      {item.kategoriLokasi}\n                    </div>\n                  </td>' },
  { search: /<td>\s*<div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var\(--text-secondary\)' }}>\s*<Calendar size={13} \/>\s*\{item.tglPembayaran \? formatDateIndo\(item.tglPembayaran\) : '—'\}\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <div style={{ display: \'flex\', alignItems: \'center\', gap: \'0.4rem\', fontSize: \'0.85rem\', color: \'var(--text-secondary)\' }}>\n                      <Calendar size={13} />\n                      {item.tglPembayaran ? formatDateIndo(item.tglPembayaran) : \'—\'}\n                    </div>\n                  </td>' }
]);

// LaporanTable.jsx
patchTable('src/components/LaporanTable.jsx', [
  { search: '<th>ID Laporan</th>', replace: '<th className="hide-on-mobile">ID Laporan</th>' },
  { search: '<th>Marine Surveyor</th>', replace: '<th className="hide-on-mobile">Marine Surveyor</th>' },
  { search: '<th>Tgl Pelaporan</th>', replace: '<th className="hide-on-tablet">Tgl Pelaporan</th>' },
  { search: /<td>\s*<span style={{ fontWeight: 700, color: 'var\(--text-muted\)', fontSize: '0.85rem' }}>\s*\{item.id\}\s*<\/span>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <span style={{ fontWeight: 700, color: \'var(--text-muted)\', fontSize: \'0.85rem\' }}>\n                      {item.id}\n                    </span>\n                  </td>' },
  { search: /<td>\s*<div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var\(--text-secondary\)' }}>\s*<User size={14} \/>\s*<span>\{item.petugas\}<\/span>\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <div style={{ display: \'flex\', alignItems: \'center\', gap: \'0.4rem\', fontWeight: 600, color: \'var(--text-secondary)\' }}>\n                      <User size={14} />\n                      <span>{item.petugas}</span>\n                    </div>\n                  </td>' },
  { search: /<td>\s*<div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var\(--text-secondary\)' }}>\s*<Calendar size={13} \/>\s*\{formatDateIndo\(item.tglLaporan\)\}\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-tablet">\n                    <div style={{ display: \'flex\', alignItems: \'center\', gap: \'0.4rem\', fontSize: \'0.85rem\', color: \'var(--text-secondary)\' }}>\n                      <Calendar size={13} />\n                      {formatDateIndo(item.tglLaporan)}\n                    </div>\n                  </td>' }
]);

// TarifTable.jsx
patchTable('src/components/TarifTable.jsx', [
  { search: '<th style={{ width: \'60px\', textAlign: \'center\', padding: \'1rem\', fontWeight: 600, color: \'var(--text-muted)\' }}>No</th>', replace: '<th className="hide-on-mobile" style={{ width: \'60px\', textAlign: \'center\', padding: \'1rem\', fontWeight: 600, color: \'var(--text-muted)\' }}>No</th>' },
  { search: '<td style={{ textAlign: \'center\', color: \'var(--text-muted)\', padding: \'1rem\' }}>{index + 1}</td>', replace: '<td className="hide-on-mobile" style={{ textAlign: \'center\', color: \'var(--text-muted)\', padding: \'1rem\' }}>{index + 1}</td>' }
]);

// UserManagementTable.jsx
patchTable('src/components/UserManagementTable.jsx', [
  { search: '<th>Avatar</th>', replace: '<th className="hide-on-mobile">Avatar</th>' },
  { search: '<th>Jabatan / Spesialisasi</th>', replace: '<th className="hide-on-mobile">Jabatan / Spesialisasi</th>' },
  { search: '<th>Status Password</th>', replace: '<th className="hide-on-tablet">Status Password</th>' },
  { search: /<td>\s*<div\s*style={{\s*width: '32px',\s*height: '32px',\s*borderRadius: '50%',\s*background: item.avatarBg \|\| '#1e3a8a',\s*color: '#fff',\s*display: 'flex',\s*alignItems: 'center',\s*justifyContent: 'center',\s*fontWeight: 800,\s*fontSize: '0.9rem'\s*}}\s*>\s*\{item.name.charAt\(0\)\}\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <div\n                      style={{\n                        width: \'32px\',\n                        height: \'32px\',\n                        borderRadius: \'50%\',\n                        background: item.avatarBg || \'#1e3a8a\',\n                        color: \'#fff\',\n                        display: \'flex\',\n                        alignItems: \'center\',\n                        justifyContent: \'center\',\n                        fontWeight: 800,\n                        fontSize: \'0.9rem\'\n                      }}\n                    >\n                      {item.name.charAt(0)}\n                    </div>\n                  </td>' },
  { search: /<td>\s*<span style={{ fontSize: '0.85rem', color: 'var\(--text-secondary\)' }}>\{item.title \|\| '—'\}<\/span>\s*<\/td>/, replace: '<td className="hide-on-mobile">\n                    <span style={{ fontSize: \'0.85rem\', color: \'var(--text-secondary)\' }}>{item.title || \'—\'}</span>\n                  </td>' },
  { search: /<td>\s*<div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', background: 'rgba\(16, 185, 129, 0.1\)', color: '#047857', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>\s*<Shield size={12} \/>\s*Aman\s*<\/div>\s*<\/td>/, replace: '<td className="hide-on-tablet">\n                    <div style={{ display: \'inline-flex\', alignItems: \'center\', gap: \'0.4rem\', fontSize: \'0.8rem\', background: \'rgba(16, 185, 129, 0.1)\', color: \'#047857\', padding: \'0.2rem 0.5rem\', borderRadius: \'4px\', fontWeight: 600 }}>\n                      <Shield size={12} />\n                      Aman\n                    </div>\n                  </td>' }
]);

