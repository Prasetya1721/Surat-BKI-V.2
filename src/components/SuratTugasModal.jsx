import React, { useState, useEffect } from 'react';
import { X, Save, Anchor, Ticket, Paperclip, Printer } from 'lucide-react';
import { useData } from '../context/DataContext';
import { calculateHonorFee } from '../utils/tariffData';
import { formatRupiah } from '../utils/formatters';
import { ModalPortal } from './ModalPortal';

import { sanitizeFormData } from '../utils/security';

export const SuratTugasModal = ({ isOpen, onClose, editItem = null, onPrint = null }) => {
  const { addSuratTugas, updateSuratTugas, adminSettings, tarifs } = useData();

  const [formData, setFormData] = useState({
    nomor: '',
    namaKapal: '',
    perihal: '',
    petugas: '',
    pangkat: 'GRADE 6 A',
    jabatan: 'SURVEYOR',
    lokasi: tarifs.length > 0 ? tarifs[0].name : '',
    tarifDasar: tarifs.length > 0 ? tarifs[0].rate : 0,
    isCito: false,
    biayaTiket: 0,
    kategoriTransportasi: 'Pesawat Terbang',
    saranaTransportasi: 'UDARA, DARAT DAN AIR',
    keteranganLain: 'BIAYA DITANGGUNG SEPENUHNYA OLEH PT.BIRO KLASIFIKASI INDONESIA (Persero) CAB.MADYA KLAS PONTIANAK',
    kepalaCabang: adminSettings?.kepalaCabang || 'MUHSON NURROCHMAT',
    nup: adminSettings?.nup || '48199-KI',
    fileTiketName: '',
    tglMulai: '',
    tglSelesai: '',
    status: 'Belum Mulai',
    catatan: ''
  });

  useEffect(() => {
    if (editItem) {
      setFormData({
        ...editItem,
        pangkat: editItem.pangkat || 'GRADE 6 A',
        jabatan: editItem.jabatan || 'SURVEYOR',
        saranaTransportasi: editItem.saranaTransportasi || 'UDARA, DARAT DAN AIR',
        keteranganLain: editItem.keteranganLain || 'BIAYA DITANGGUNG SEPENUHNYA OLEH PT.BIRO KLASIFIKASI INDONESIA (Persero) CAB.MADYA KLAS PONTIANAK',
        kepalaCabang: editItem.kepalaCabang || adminSettings?.kepalaCabang || 'MUHSON NURROCHMAT',
        nup: editItem.nup || adminSettings?.nup || '48199-KI',
        tarifDasar: editItem.tarifDasar || 3500000,
        isCito: !!editItem.isCito,
        biayaTiket: editItem.biayaTiket || 0,
        kategoriTransportasi: editItem.kategoriTransportasi || 'Pesawat Terbang',
        fileTiketName: editItem.fileTiketName || ''
      });
    } else {
      const nextNum = String(Math.floor(Math.random() * 900) + 100);
      setFormData({
        nomor: `A 0    /SV.${nextNum}/PK/KI-26`,
        namaKapal: '',
        perihal: '',
        petugas: '',
        pangkat: 'GRADE 6 A',
        jabatan: 'SURVEYOR',
        lokasi: tarifs.length > 0 ? tarifs[0].name : '',
        tarifDasar: tarifs.length > 0 ? tarifs[0].rate : 0,
        isCito: false,
        biayaTiket: 1250000,
        kategoriTransportasi: 'Pesawat Terbang',
        saranaTransportasi: 'UDARA, DARAT DAN AIR',
        keteranganLain: 'BIAYA DITANGGUNG SEPENUHNYA OLEH PT.BIRO KLASIFIKASI INDONESIA (Persero) CAB.MADYA KLAS PONTIANAK',
        kepalaCabang: adminSettings?.kepalaCabang || 'MUHSON NURROCHMAT',
        nup: adminSettings?.nup || '48199-KI',
        fileTiketName: '',
        tglMulai: new Date().toISOString().split('T')[0],
        tglSelesai: new Date().toISOString().split('T')[0],
        status: 'Belum Mulai',
        catatan: ''
      });
    }
  }, [editItem, isOpen, adminSettings]);

  if (!isOpen) return null;

  const handleLocationChange = (locName) => {
    const matched = tarifs.find((t) => t.name === locName);
    const newRate = matched ? matched.rate : formData.tarifDasar;
    setFormData((prev) => ({
      ...prev,
      lokasi: locName,
      tarifDasar: newRate
    }));
  };

  const handleTicketFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        fileTiketName: file.name
      }));
    }
  };

  const { baseRate, citoSurcharge } = calculateHonorFee(formData.tarifDasar, formData.isCito);
  const ticketFee = Number(formData.biayaTiket) || 0;
  const totalEstimasiGrand = baseRate + citoSurcharge + ticketFee;

  const processSave = () => {
    if (!formData.nomor || !formData.namaKapal || !formData.perihal || !formData.petugas) {
      alert('Mohon isi Nomor Surat, Nama Kapal, Perihal, dan Nama Surveyor!');
      return null;
    }

    const payload = sanitizeFormData({
      ...formData,
      tarifDasar: baseRate,
      biayaTiket: ticketFee,
      jumlahEstimasi: totalEstimasiGrand
    });

    let savedItem = payload;
    if (editItem) {
      updateSuratTugas(editItem.id, payload);
      savedItem = { ...editItem, ...payload };
    } else {
      savedItem = addSuratTugas(payload);
    }
    return savedItem;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const saved = processSave();
    if (saved) {
      onClose();
    }
  };

  const handleSaveAndPrint = (e) => {
    e.preventDefault();
    const saved = processSave();
    if (saved) {
      onClose();
      if (onPrint) {
        onPrint(saved);
      }
    }
  };

  return (
    <ModalPortal>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" style={{ maxWidth: '680px' }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Anchor size={20} color="var(--accent-primary)" />
              <h3 className="modal-title">{editItem ? 'Ubah Surat Tugas Survei Kapal' : 'Buat Surat Tugas Survei Kapal Baru'}</h3>
            </div>
            <button className="btn btn-secondary btn-icon" onClick={onClose}>
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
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
                      border: `1.5px solid ${formData.isCito ? '#ef4444' : 'var(--border-color)'}`,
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
            <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Batal
              </button>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)', fontWeight: 700 }}
                  onClick={handleSaveAndPrint}
                  title="Simpan data dan langsung cetak PDF Surat Tugas"
                >
                  <Printer size={16} color="var(--accent-primary)" />
                  <span>Simpan & Cetak Surat Tugas</span>
                </button>

                <button type="submit" className="btn btn-primary">
                  <Save size={16} />
                  <span>Simpan Surat Tugas</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </ModalPortal>
  );
};
