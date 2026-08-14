const fs = require('fs');

let content = fs.readFileSync('src/components/DayDetailModal.jsx', 'utf8');

const startTag = '{/* Form Laporan / Lanjutan */}';
const endTag = '<div className="form-group">\n                    <label className="form-label">Status Laporan</label>';

const startIdx = content.indexOf(startTag);
const endIdx = content.indexOf(endTag);

if (startIdx !== -1 && endIdx !== -1) {
  const newFormContent = `{/* Form Laporan / Lanjutan */}
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '1rem' }}>Form Laporan Survei (Isi Sesuai Template)</h4>
                  
                  <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">TANGGAL *</label>
                      <input
                        type="date"
                        className="form-input"
                        value={formData.tglMulai}
                        onChange={(e) => setFormData({ ...formData, tglMulai: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">NAMA KAPAL *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.namaKapal}
                        onChange={(e) => setFormData({ ...formData, namaKapal: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">LOKASI SURVEY</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.lokasi}
                        onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">NILAI (Rp)</label>
                      <input
                        type="number"
                        className="form-input"
                        value={formData.biayaTiket}
                        onChange={(e) => setFormData({ ...formData, biayaTiket: Number(e.target.value) || 0 })}
                        placeholder="Contoh: 1500000"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: '1rem' }}>
                    <label className="form-label">NAMA SURVEY</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.jenisSurvey || ''}
                      onChange={(e) => setFormData({ ...formData, jenisSurvey: e.target.value })}
                    />
                  </div>

                  <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">NO AGENDA</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.noAgenda || ''}
                        onChange={(e) => setFormData({ ...formData, noAgenda: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">NO CDA</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.noCda || ''}
                        onChange={(e) => setFormData({ ...formData, noCda: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">NO.SO</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.noOrder || ''}
                        onChange={(e) => setFormData({ ...formData, noOrder: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">NO.WBS</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.noWbs || ''}
                        onChange={(e) => setFormData({ ...formData, noWbs: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Paperclip size={14} /> Keterangan / Hasil (Opsional)
                    </label>
                    <textarea
                      className="form-textarea"
                      style={{ minHeight: '80px' }}
                      value={formData.hasil}
                      onChange={(e) => setFormData({ ...formData, hasil: e.target.value })}
                    />
                  </div>

                  `;
                  
  content = content.substring(0, startIdx) + newFormContent + content.substring(endIdx);
  fs.writeFileSync('src/components/DayDetailModal.jsx', content);
  console.log('DayDetailModal patched successfully.');
} else {
  console.log('Could not find markers!');
}
