const fs = require('fs');
let content = fs.readFileSync('src/components/LaporanModal.jsx', 'utf8');

// Update state initialization
content = content.replace(
  /const \[formData, setFormData\] = useState\(\{[\s\S]*?petugas: '' \/\/ to maintain compatibility with other parts\n  \}\);/,
  `const [formData, setFormData] = useState({
    namaKapal: '',
    pemohon: '',
    jenisSurvey: '',
    tempatSurvey: '',
    tglMulai: '',
    tglAkhir: '',
    agenda: '',
    noOrder: '',
    jumlahHariLibur: 0,
    tiketHotelValue: '',
    tiketPesawatValue: '',
    status: 'Draf',
    petugas: '' // to maintain compatibility with other parts
  });`
);

content = content.replace(
  /const \[files, setFiles\] = useState\(\{[\s\S]*?tiketPesawat: null\n  \}\);/,
  `const [files, setFiles] = useState({
    fotoSurvey: null,
    tiketVisit: null,
    tiketHotel: null,
    tiketPesawat: null
  });`
);

// Update useEffect setFormData (editItem)
content = content.replace(
  /setFormData\(\{\n        namaKapal: editItem\.namaKapal[\s\S]*?petugas: editItem\.petugas \|\| ''\n      \}\);/,
  `setFormData({
        namaKapal: editItem.namaKapal || '',
        pemohon: editItem.pemohon || '',
        jenisSurvey: editItem.jenisSurvey || '',
        tempatSurvey: editItem.tempatSurvey || '',
        tglMulai: editItem.tglMulai || editItem.tglLapor || '',
        tglAkhir: editItem.tglAkhir || editItem.tglLapor || '',
        agenda: editItem.agenda || editItem.hasil || '',
        noOrder: editItem.noOrder || '',
        jumlahHariLibur: editItem.jumlahHariLibur || 0,
        tiketHotelValue: editItem.tiketHotelValue || '',
        tiketPesawatValue: editItem.tiketPesawatValue || '',
        status: editItem.status || 'Draf',
        petugas: editItem.petugas || ''
      });`
);

// Update useEffect setFormData (newItem)
content = content.replace(
  /setFormData\(\{\n        namaKapal: '',\n        pemohon: '',\n        jenisSurvey: '',\n        tempatSurvey: '',\n        tglMulai: today,\n        tglAkhir: today,\n        agenda: '',\n        noOrder: '',\n    nilai: '',\n    noCda: '',\n    noWbs: '',\n        jumlahHariLibur: 0,\n        status: 'Draf',\n        petugas: 'Surveyor BKI' \n      \}\);/,
  `setFormData({
        namaKapal: '',
        pemohon: '',
        jenisSurvey: '',
        tempatSurvey: '',
        tglMulai: today,
        tglAkhir: today,
        agenda: '',
        noOrder: '',
        jumlahHariLibur: 0,
        tiketHotelValue: '',
        tiketPesawatValue: '',
        status: 'Draf',
        petugas: 'Surveyor BKI' 
      });`
);

// Replace the modal body HTML
const modalBodyStart = content.indexOf('<div className="modal-body"');
const modalBodyEnd = content.indexOf('<div className="modal-footer"');

if (modalBodyStart !== -1 && modalBodyEnd !== -1) {
  const newModalBody = `<div className="modal-body" style={{ maxHeight: '65vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">NAMA KAPAL / OBJEK *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.namaKapal}
                    onChange={(e) => setFormData({ ...formData, namaKapal: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">PEMOHON</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.pemohon}
                    onChange={(e) => setFormData({ ...formData, pemohon: e.target.value })}
                  />
                </div>
              </div>
              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">JENIS SURVEY</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.jenisSurvey}
                    onChange={(e) => setFormData({ ...formData, jenisSurvey: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">TEMPAT SURVEY</label>
                  <select
                    className="form-select"
                    value={formData.tempatSurvey}
                    onChange={(e) => handleLocationChange(e.target.value)}
                  >
                    <option value="">-- Pilih Lokasi --</option>
                    {tarifs.map((loc) => (
                      <option key={loc.id} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">TANGGAL MULAI *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.tglMulai}
                    onChange={(e) => setFormData({ ...formData, tglMulai: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">TANGGAL AKHIR *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.tglAkhir}
                    onChange={(e) => setFormData({ ...formData, tglAkhir: e.target.value })}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="form-label">AGENDA</label>
                <textarea
                  className="form-textarea"
                  style={{ minHeight: '80px' }}
                  value={formData.agenda}
                  onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
                />
              </div>

              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">NO.ORDER</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.noOrder}
                    onChange={(e) => setFormData({ ...formData, noOrder: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">JUMLAH HARI LIBUR</label>
                  <input
                    type="number"
                    className="form-input"
                    min="0"
                    value={formData.jumlahHariLibur}
                    onChange={(e) => setFormData({ ...formData, jumlahHariLibur: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
              
              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="form-group">
                  <label className="form-label">TIKET HOTEL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.tiketHotelValue}
                    onChange={(e) => setFormData({ ...formData, tiketHotelValue: e.target.value })}
                    placeholder="Rp..."
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">TIKET PESAWAT DAN TAXI</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.tiketPesawatValue}
                    onChange={(e) => setFormData({ ...formData, tiketPesawatValue: e.target.value })}
                    placeholder="Rp..."
                  />
                </div>
              </div>

              {/* Uploads Section */}
              <div style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Upload size={16} /> Lampiran Dokumen
                </h4>
                
                <div className="responsive-grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>UPLOAD POTO</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
                        <ImageIcon size={14} /> Pilih File
                        <input type="file" style={{ display: 'none' }} accept="image/*" onChange={(e) => handleFileChange(e, 'fotoSurvey')} />
                      </label>
                    </div>
                    {files.fotoSurvey && <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--accent-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{files.fotoSurvey.name}</div>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>UPLAD TIKET VISIT</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
                        <FileText size={14} /> Pilih File
                        <input type="file" style={{ display: 'none' }} accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'tiketVisit')} />
                      </label>
                    </div>
                    {files.tiketVisit && <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--accent-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{files.tiketVisit.name}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>UPLOAD TIKET HOTEL</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
                        <FileText size={14} /> Pilih File
                        <input type="file" style={{ display: 'none' }} accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'tiketHotel')} />
                      </label>
                    </div>
                    {files.tiketHotel && <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--accent-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{files.tiketHotel.name}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{ fontSize: '0.75rem' }}>UPLOAD TIKET PESAWAT DAN TAXI</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
                        <FileText size={14} /> Pilih File
                        <input type="file" style={{ display: 'none' }} accept=".pdf,image/*" onChange={(e) => handleFileChange(e, 'tiketPesawat')} />
                      </label>
                    </div>
                    {files.tiketPesawat && <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--accent-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{files.tiketPesawat.name}</div>}
                  </div>
                </div>
              </div>
            </div>
            `;
  
  content = content.substring(0, modalBodyStart) + newModalBody + content.substring(modalBodyEnd);
  fs.writeFileSync('src/components/LaporanModal.jsx', content);
  console.log('LaporanModal patched successfully.');
} else {
  console.log('Failed to find modal-body boundaries in LaporanModal.');
}
