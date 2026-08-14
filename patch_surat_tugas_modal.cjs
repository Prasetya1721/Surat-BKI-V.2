const fs = require('fs');

let content = fs.readFileSync('src/components/SuratTugasModal.jsx', 'utf8');

// Replace the entire modal-body to match the new layout
const modalBodyStart = content.indexOf('<div className="modal-body">');
const modalBodyEnd = content.indexOf('<div className="modal-footer"');

if (modalBodyStart !== -1 && modalBodyEnd !== -1) {
  const newModalBody = `<div className="modal-body">
              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Nomor Surat Tugas *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.nomor}
                    onChange={(e) => setFormData({ ...formData, nomor: e.target.value })}
                    placeholder="Contoh: A 0 /SV.201/PK/KI-26"
                    required
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Nama Kapal (Vessel Name) *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.namaKapal}
                    onChange={(e) => setFormData({ ...formData, namaKapal: e.target.value })}
                    placeholder="Contoh: KAPUAS BAHARI XXII"
                    required
                  />
                </div>
              </div>

              <div className="responsive-grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">1. Nama Class Surveyor *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.petugas}
                    onChange={(e) => setFormData({ ...formData, petugas: e.target.value })}
                    placeholder="Contoh: ALFIAN BONE PUTRA"
                    required
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">2. Pangkat / Grade *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.pangkat}
                    onChange={(e) => setFormData({ ...formData, pangkat: e.target.value })}
                    placeholder="Contoh: GRADE 6 A"
                    required
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">3. Jabatan *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.jabatan}
                    onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
                    placeholder="Contoh: SURVEYOR"
                    required
                  />
                </div>
              </div>

              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">4. Lokasi (Untuk Pergi Ke) *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.lokasi}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    placeholder="Contoh: KENDAWANGAN"
                    list="lokasi-list"
                    required
                  />
                  <datalist id="lokasi-list">
                    {tarifs.map((loc) => (
                      <option key={loc.id} value={loc.name} />
                    ))}
                  </datalist>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">5. Keperluan / Perihal Survei *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.perihal}
                    onChange={(e) => setFormData({ ...formData, perihal: e.target.value })}
                    placeholder="Contoh: DINAS SURVEY KLAS"
                    required
                  />
                </div>
              </div>

              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">6. Tanggal Mulai *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.tglMulai}
                    onChange={(e) => setFormData({ ...formData, tglMulai: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">7. Tanggal Selesai *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.tglSelesai}
                    onChange={(e) => setFormData({ ...formData, tglSelesai: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">8. Sarana Transportasi *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.saranaTransportasi}
                    onChange={(e) => setFormData({ ...formData, saranaTransportasi: e.target.value })}
                    placeholder="Contoh: UDARA, DARAT DAN AIR"
                    required
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">9. Keterangan Lain (Pembiayaan) *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.keteranganLain}
                    onChange={(e) => setFormData({ ...formData, keteranganLain: e.target.value })}
                    placeholder="Contoh: BIAYA DITANGGUNG SEPENUHNYA OLEH..."
                    required
                  />
                </div>
              </div>

              <div className="responsive-grid-2" style={{ gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                    <label className="form-label" style={{ margin: 0, fontWeight: 700, color: '#475569' }}>Penandatangan: Nama Kepala Cabang *</label>
                    <span style={{ fontSize: '0.7rem', color: '#1e3a8a', background: '#e0e7ff', padding: '0.15rem 0.5rem', borderRadius: '4px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      ⚙️ Otomatis Admin
                    </span>
                  </div>
                  <input
                    type="text"
                    className="form-input"
                    style={{ fontWeight: 700, color: '#0f172a' }}
                    value={adminSettings?.kepalaCabang || formData.kepalaCabang}
                    onChange={(e) => setFormData({ ...formData, kepalaCabang: e.target.value })}
                    placeholder="MUHSON NURROCHMAT"
                    required
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                    <label className="form-label" style={{ margin: 0, fontWeight: 700, color: '#475569' }}>NUP Kepala Cabang *</label>
                    <span style={{ fontSize: '0.7rem', color: '#1e3a8a', background: '#e0e7ff', padding: '0.15rem 0.5rem', borderRadius: '4px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      ⚙️ Otomatis Admin
                    </span>
                  </div>
                  <input
                    type="text"
                    className="form-input"
                    style={{ fontWeight: 700, color: '#0f172a' }}
                    value={adminSettings?.nup || formData.nup}
                    onChange={(e) => setFormData({ ...formData, nup: e.target.value })}
                    placeholder="48199-KI"
                    required
                  />
                </div>
              </div>

              {/* Keep the Tarif Dasar, CITO and Ticket sections below for system calculation */}
              <div style={{ padding: '1rem', borderTop: '2px dashed var(--border-color)', marginTop: '1rem' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Konfigurasi Tarif & Honorarium (Internal)
                </h4>
                
                <div className="responsive-grid-2" style={{ gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Tarif Dasar Lokasi Sesuai SPPD (Rp)</label>
                    <input
                      type="number"
                      min="0"
                      step="100000"
                      className="form-input"
                      value={formData.tarifDasar}
                      onChange={(e) => setFormData({ ...formData, tarifDasar: Number(e.target.value) || 0 })}
                    />
                  </div>
                  {/* CITO / Hari Libur Checkbox */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.65rem 0.85rem',
                      background: formData.isCito ? 'rgba(239, 68, 68, 0.12)' : 'var(--bg-card-solid)',
                      border: \`1.5px solid \${formData.isCito ? '#ef4444' : 'var(--border-color)'}\`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      marginTop: '1.5rem'
                    }}
                    onClick={() => setFormData({ ...formData, isCito: !formData.isCito })}
                  >
                    <input
                      type="checkbox"
                      id="citoCheck"
                      checked={formData.isCito}
                      onChange={(e) => setFormData({ ...formData, isCito: e.target.checked })}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                    <label htmlFor="citoCheck" style={{ cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700, color: formData.isCito ? '#ef4444' : 'var(--text-primary)' }}>
                      CITO / Hari Libur (+50%)
                    </label>
                  </div>
                </div>

                <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '0.85rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Bukti Tiket Transport (Opsional)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
                        <Paperclip size={14} /> Pilih Tiket
                        <input type="file" style={{ display: 'none' }} accept=".pdf,image/*" onChange={handleFileChange} />
                      </label>
                    </div>
                    {formData.fileTiketName && <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', color: 'var(--accent-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{formData.fileTiketName}</div>}
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Kategori Kendaraan / Tiket</label>
                    <select
                      className="form-select"
                      value={formData.kategoriTransportasi}
                      onChange={(e) => setFormData({ ...formData, kategoriTransportasi: e.target.value })}
                    >
                      <option value="Pesawat Terbang">Pesawat Terbang</option>
                      <option value="Kapal Laut / Ferry">Kapal Laut / Ferry</option>
                      <option value="Bus / Travel">Bus / Travel</option>
                      <option value="Kendaraan Pribadi">Kendaraan Pribadi (Darat)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Total Nominal Biaya Tiket Aktual (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="50000"
                    className="form-input"
                    value={formData.biayaTiket}
                    onChange={(e) => setFormData({ ...formData, biayaTiket: Number(e.target.value) || 0 })}
                    placeholder="Contoh: 1500000"
                  />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem', fontStyle: 'italic' }}>
                    * Biaya tiket akan otomatis ditambahkan ke total kwitansi honorarium.
                  </div>
                </div>
              </div>
            </div>
            `;
  
  content = content.substring(0, modalBodyStart) + newModalBody + content.substring(modalBodyEnd);
  fs.writeFileSync('src/components/SuratTugasModal.jsx', content);
  console.log('SuratTugasModal patched successfully.');
} else {
  console.log('Failed to find modal-body boundaries in SuratTugasModal.');
}
