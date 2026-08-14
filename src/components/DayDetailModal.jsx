import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, User, FileText, CheckCircle2, Plus, Save, Anchor, Ticket, Paperclip, Printer } from 'lucide-react';
import { formatDateIndo, getStatusBadgeClass, formatRupiah } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { ModalPortal } from './ModalPortal';
import { SuratTugasPrintModal } from './SuratTugasPrintModal';
import { LaporanPrintModal } from './LaporanPrintModal';
import { sanitizeFormData } from '../utils/security';

export const DayDetailModal = ({ isOpen, onClose, selectedDate, tasksOnDate, kwitansiList, laporanList }) => {
  const { currentUser } = useAuth();
  const { suratTugas, addLaporanSurvei, updateSuratTugas, updateKwitansiHonor, kwitansiHonor, adminSettings } = useData();

  const [activeTab, setActiveTab] = useState('view');
  const [printSuratItem, setPrintSuratItem] = useState(null);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  const [printLaporanItem, setPrintLaporanItem] = useState(null);
  const [isLaporanPrintModalOpen, setIsLaporanPrintModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    nomor: '',
    namaKapal: '',
    petugas: '',
    pangkat: 'GRADE 6 A',
    jabatan: 'SURVEYOR',
    perihal: 'DINAS SURVEY KLAS',
    lokasi: '',
    saranaTransportasi: 'UDARA, DARAT DAN AIR',
    keteranganLain: 'BIAYA DITANGGUNG SEPENUHNYA OLEH PT.BIRO KLASIFIKASI INDONESIA (Persero) CAB.MADYA KLAS PONTIANAK',
    kepalaCabang: adminSettings?.kepalaCabang || 'MUHSON NURROCHMAT',
    nup: adminSettings?.nup || '48199-KI',
    tglMulai: '',
    tglSelesai: '',
    suratId: '',
    isCito: false,
    biayaTiket: 0,
    kategoriTransportasi: 'Pesawat Terbang',
    fileTiketName: '',
    hasil: '',
    status: 'Terkirim'
  });

  useEffect(() => {
    if (selectedDate && isOpen) {
      const activeSurat = tasksOnDate.length > 0 ? tasksOnDate[0] : (suratTugas[0] || null);

      setFormData({
        nomor: activeSurat?.nomor || `A 0    /SV.${Math.floor(Math.random() * 900) + 100}/PK/KI-26`,
        namaKapal: activeSurat?.namaKapal || 'KAPUAS BAHARI XXII',
        petugas: activeSurat?.petugas || currentUser?.name || 'ALFIAN BONE PUTRA',
        pangkat: activeSurat?.pangkat || 'GRADE 6 A',
        jabatan: activeSurat?.jabatan || 'SURVEYOR',
        perihal: activeSurat?.perihal || 'DINAS SURVEY KLAS',
        lokasi: activeSurat?.lokasi || 'KENDAWANGAN',
        saranaTransportasi: activeSurat?.saranaTransportasi || 'UDARA, DARAT DAN AIR',
        keteranganLain: activeSurat?.keteranganLain || 'BIAYA DITANGGUNG SEPENUHNYA OLEH PT.BIRO KLASIFIKASI INDONESIA (Persero) CAB.MADYA KLAS PONTIANAK',
        kepalaCabang: activeSurat?.kepalaCabang || adminSettings?.kepalaCabang || 'MUHSON NURROCHMAT',
        nup: activeSurat?.nup || adminSettings?.nup || '48199-KI',
        tglMulai: selectedDate,
        tglSelesai: selectedDate,
        suratId: activeSurat?.id || '',
        isCito: activeSurat ? !!activeSurat.isCito : false,
        biayaTiket: activeSurat?.biayaTiket || 1250000,
        kategoriTransportasi: activeSurat?.kategoriTransportasi || 'Pesawat Terbang',
        fileTiketName: activeSurat?.fileTiketName || '',
        hasil: '',
        status: 'Terkirim'
      });

      if (currentUser?.role === 'surveyor') {
        setActiveTab('input');
      } else {
        setActiveTab('view');
      }
    }
  }, [selectedDate, isOpen, currentUser, tasksOnDate, suratTugas]);

  if (!isOpen || !selectedDate) return null;

  const formattedDate = formatDateIndo(selectedDate);

  const handleSuratSelect = (suratId) => {
    const selected = suratTugas.find((s) => s.id === suratId);
    setFormData((prev) => ({
      ...prev,
      suratId,
      namaKapal: selected?.namaKapal || prev.namaKapal,
      lokasi: selected?.lokasi || prev.lokasi,
      isCito: selected ? !!selected.isCito : prev.isCito,
      biayaTiket: selected?.biayaTiket || prev.biayaTiket,
      kategoriTransportasi: selected?.kategoriTransportasi || prev.kategoriTransportasi,
      fileTiketName: selected?.fileTiketName || prev.fileTiketName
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

  const handleOpenPrint = (surat) => {
    setPrintSuratItem(surat);
    setIsPrintModalOpen(true);
  };

  const processSaveSurvey = () => {
    if (!formData.namaKapal || !formData.petugas || !formData.hasil) {
      alert('Mohon lengkapi Nama Kapal, Nama Surveyor, dan Hasil Survei!');
      return null;
    }

    let targetSurat = null;
    let finalSuratId = formData.suratId;

    if (finalSuratId) {
      const existingSurat = suratTugas.find((s) => s.id === finalSuratId);
      if (existingSurat) {
        const baseRate = existingSurat.tarifDasar || 3500000;
        const citoRate = formData.isCito ? Math.round(baseRate * 1.5) : baseRate;
        const totalWithTiket = citoRate + (Number(formData.biayaTiket) || 0);

        const updatedSuratObj = {
          ...existingSurat,
          nomor: formData.nomor || existingSurat.nomor,
          namaKapal: formData.namaKapal,
          petugas: formData.petugas,
          pangkat: formData.pangkat,
          jabatan: formData.jabatan,
          perihal: formData.perihal,
          lokasi: formData.lokasi,
          saranaTransportasi: formData.saranaTransportasi,
          keteranganLain: formData.keteranganLain,
          kepalaCabang: formData.kepalaCabang,
          nup: formData.nup,
          tglMulai: formData.tglMulai,
          tglSelesai: formData.tglSelesai,
          isCito: formData.isCito,
          biayaTiket: formData.biayaTiket,
          kategoriTransportasi: formData.kategoriTransportasi,
          fileTiketName: formData.fileTiketName,
          jumlahEstimasi: totalWithTiket
        };

        updateSuratTugas(existingSurat.id, updatedSuratObj);
        targetSurat = updatedSuratObj;

        const linkedKwitansi = kwitansiHonor.find((k) => k.suratId === existingSurat.id);
        if (linkedKwitansi) {
          updateKwitansiHonor(linkedKwitansi.id, {
            ...linkedKwitansi,
            isCito: formData.isCito,
            biayaTiket: formData.biayaTiket,
            jumlah: totalWithTiket,
            catatan: `Honorarium ${formData.isCito ? 'CITO (+50%)' : 'Standar'} + Tiket (${formData.kategoriTransportasi}: ${formatRupiah(formData.biayaTiket)})`
          });
        }
      }
    } else {
      const existingSurat = suratTugas.find(s => s.namaKapal?.toLowerCase() === formData.namaKapal?.toLowerCase());
      if (existingSurat) {
        targetSurat = existingSurat;
        finalSuratId = existingSurat.id;
      } else {
        const nextNum = String(Math.floor(Math.random() * 900) + 100);
        targetSurat = addSuratTugas({
          nomor: formData.nomor || `A 0    /SV.${nextNum}/PK/KI-26`,
          namaKapal: formData.namaKapal,
          perihal: formData.perihal || `DINAS SURVEY KLAS`,
          petugas: formData.petugas,
          pangkat: formData.pangkat || 'GRADE 6 A',
          jabatan: formData.jabatan || 'SURVEYOR',
          lokasi: formData.lokasi || 'KENDAWANGAN',
          saranaTransportasi: formData.saranaTransportasi || 'UDARA, DARAT DAN AIR',
          keteranganLain: formData.keteranganLain || 'BIAYA DITANGGUNG SEPENUHNYA OLEH PT.BIRO KLASIFIKASI INDONESIA (Persero) CAB.MADYA KLAS PONTIANAK',
          kepalaCabang: formData.kepalaCabang || 'MUHSON NURROCHMAT',
          nup: formData.nup || '48199-KI',
          tarifDasar: 3500000,
          isCito: formData.isCito,
          biayaTiket: Number(formData.biayaTiket) || 0,
          kategoriTransportasi: formData.kategoriTransportasi || 'Pesawat Terbang',
          fileTiketName: formData.fileTiketName || '',
          tglMulai: formData.tglMulai || new Date().toISOString().split('T')[0],
          tglSelesai: formData.tglSelesai || new Date().toISOString().split('T')[0],
          status: 'Berjalan',
          catatan: formData.hasil
        });
        finalSuratId = targetSurat.id;
      }
    }

    const citoPrefix = formData.isCito ? '[⚡ CITO / Hari Libur (+50%)] ' : '';
    const tiketInfo = formData.biayaTiket ? ` [🎟️ Tiket ${formData.kategoriTransportasi}: ${formatRupiah(formData.biayaTiket)}]` : '';

    addLaporanSurvei(
      sanitizeFormData({
        suratId: finalSuratId,
        namaKapal: formData.namaKapal,
        petugas: formData.petugas,
        tglLapor: formData.tglMulai,
        tglSelesai: formData.tglSelesai,
        lokasi: formData.lokasi,
        isCito: formData.isCito,
        biayaTiket: formData.biayaTiket,
        fileTiketName: formData.fileTiketName,
        hasil: `${citoPrefix}${tiketInfo} [Kapal: ${formData.namaKapal} | Lokasi: ${formData.lokasi}] ${formData.hasil}`,
        status: formData.status
      })
    );

    return targetSurat;
  };

  const handleSaveSurvey = (e) => {
    e.preventDefault();
    const savedSurat = processSaveSurvey();
    if (savedSurat !== null) {
      alert(
        `Laporan survei kelayakan kapal ${formData.namaKapal} ${formData.biayaTiket ? `beserta Tiket ${formatRupiah(formData.biayaTiket)}` : ''} berhasil disimpan!`
      );
      onClose();
    }
  };

  const handleSaveAndPrintSurvey = (e) => {
    e.preventDefault();
    const savedSurat = processSaveSurvey();
    if (savedSurat !== null) {
      onClose();
      const itemToPrint = savedSurat || (suratTugas.length > 0 ? suratTugas[0] : null);
      if (itemToPrint) {
        setPrintSuratItem(itemToPrint);
        setIsPrintModalOpen(true);
      }
    }
  };

  return (
    <ModalPortal>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" style={{ maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="card-title-group">
              <Anchor size={22} style={{ color: 'var(--accent-primary)' }} />
              <div>
                <h3 className="modal-title">Inspeksi Kapal BKI Tanggal {formattedDate}</h3>
                <div className="card-subtitle">{tasksOnDate.length} Surat Tugas aktif pada tanggal ini</div>
              </div>
            </div>
            <button className="btn btn-secondary btn-icon" onClick={onClose}>
              <X size={18} />
            </button>
          </div>

          {/* Tab Selector inside Modal */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-main)' }}>
            <button
              className="btn"
              style={{
                flex: 1,
                borderRadius: 0,
                borderBottom: activeTab === 'view' ? '3px solid var(--accent-primary)' : 'none',
                background: activeTab === 'view' ? 'var(--accent-light)' : 'transparent',
                color: activeTab === 'view' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: 700
              }}
              onClick={() => setActiveTab('view')}
            >
              <Calendar size={16} />
              <span>Lihat Tugas ({tasksOnDate.length})</span>
            </button>
            <button
              className="btn"
              style={{
                flex: 1,
                borderRadius: 0,
                borderBottom: activeTab === 'input' ? '3px solid var(--accent-primary)' : 'none',
                background: activeTab === 'input' ? 'var(--accent-light)' : 'transparent',
                color: activeTab === 'input' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: 700
              }}
              onClick={() => setActiveTab('input')}
            >
              <Plus size={16} />
              <span>Form Pengisian Survei Kapal</span>
            </button>
          </div>

          <div className="modal-body">
            {activeTab === 'view' ? (
              tasksOnDate.length === 0 ? (
                <div className="table-empty">
                  <Anchor size={40} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
                  <p>Tidak ada jadwal survei kapal pada tanggal ini.</p>
                  <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={() => setActiveTab('input')}>
                    <Plus size={15} />
                    <span>Isi Laporan Survei Kapal Baru</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {tasksOnDate.map((st) => {
                    const kwitansi = kwitansiList.find((k) => k.suratId === st.id);
                    const laporan = laporanList.find((l) => l.suratId === st.id);

                    return (
                      <div
                        key={st.id}
                        style={{
                          background: 'var(--bg-card-solid)',
                          border: '1px solid var(--border-color-strong)',
                          borderRadius: 'var(--radius-md)',
                          padding: '1.25rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.75rem'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
                              {st.nomor}
                            </div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e3a8a', marginTop: '0.15rem' }}>
                              🚢 {st.namaKapal || 'MV Samudra Jaya'}
                            </div>
                            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                              {st.perihal}
                            </div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                              <button
                                className="btn btn-primary btn-sm"
                                style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
                                onClick={() => handleOpenPrint(st)}
                                title="Download / Cetak PDF Surat Tugas"
                              >
                                <Printer size={13} />
                                <span>Cetak ST</span>
                              </button>
                              <span className={`badge ${getStatusBadgeClass(st.status)}`}>
                                <span className="badge-dot" />
                                {st.status}
                              </span>
                            </div>
                            {st.isCito && (
                              <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>
                                ⚡ CITO / Libur (+50%)
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="responsive-grid-2" style={{ gap: '0.5rem', fontSize: '0.85rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
                            <User size={14} />
                            <span>{st.petugas}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
                            <MapPin size={14} />
                            <span>{st.lokasi}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', gridColumn: 'span 2' }}>
                            <Calendar size={14} />
                            <span>Periode: {formatDateIndo(st.tglMulai)} s/d {formatDateIndo(st.tglSelesai)}</span>
                          </div>
                        </div>

                        {/* Travel Ticket Badge if present */}
                        {st.biayaTiket > 0 && (
                          <div style={{ padding: '0.5rem 0.75rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '6px', fontSize: '0.8rem', color: '#065f46', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
                              <Ticket size={15} color="#10b981" />
                              <span>Tiket {st.kategoriTransportasi || 'Perjalanan'}: {formatRupiah(st.biayaTiket)}</span>
                            </div>
                            {st.fileTiketName && (
                              <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <Paperclip size={12} />
                                <span>{st.fileTiketName}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Status Kwitansi & Laporan */}
                        <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem', borderTop: '1px dashed var(--border-color)', fontSize: '0.8rem' }}>
                          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <FileText size={14} color="var(--text-muted)" />
                            <span>Kwitansi:</span>
                            {kwitansi ? (
                              <span className={`badge ${getStatusBadgeClass(kwitansi.status)}`} style={{ fontSize: '0.7rem' }}>
                                {kwitansi.status} ({formatRupiah(kwitansi.jumlah)})
                              </span>
                            ) : (
                              <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Belum dibuat</span>
                            )}
                          </div>

                          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                            <CheckCircle2 size={14} color="var(--text-muted)" />
                            <span>Laporan:</span>
                            {laporan ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                <span className={`badge ${getStatusBadgeClass(laporan.status)}`} style={{ fontSize: '0.7rem' }}>
                                  {laporan.status}
                                </span>
                                <button
                                  className="btn btn-secondary btn-sm"
                                  style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                                  onClick={() => {
                                    setPrintLaporanItem(laporan);
                                    setIsLaporanPrintModalOpen(true);
                                  }}
                                  title="Cetak PDF Laporan"
                                >
                                  <Printer size={11} />
                                  <span>PDF</span>
                                </button>
                              </div>
                            ) : (
                              <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Belum dibuat</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              /* Input Marine Survey Form for Surveyor */
              <form onSubmit={handleSaveSurvey}>
                <div style={{ paddingBottom: '1rem', marginBottom: '1.5rem', borderBottom: '2px dashed var(--border-color)' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '1rem' }}>Form Surat Tugas</h4>
                  <div className="responsive-grid-2" style={{ gap: '1rem' }}>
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

                  <div className="responsive-grid-3" style={{ gap: '1rem', marginTop: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">1. Nama Class Surveyor *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.petugas}
                        onChange={(e) => setFormData({ ...formData, petugas: e.target.value })}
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
                        required
                      />
                    </div>
                  </div>

                  <div className="responsive-grid-2" style={{ gap: '1rem', marginTop: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">4. Lokasi (Untuk Pergi Ke) *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.lokasi}
                        onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">5. Keperluan / Perihal Survei *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.perihal}
                        onChange={(e) => setFormData({ ...formData, perihal: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="responsive-grid-2" style={{ gap: '1rem', marginTop: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">8. Sarana Transportasi *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={formData.saranaTransportasi}
                        onChange={(e) => setFormData({ ...formData, saranaTransportasi: e.target.value })}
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
                        required
                      />
                    </div>
                  </div>

                  <div className="responsive-grid-2" style={{ gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', marginTop: '1.5rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                        <label className="form-label" style={{ margin: 0, fontWeight: 700, color: '#475569' }}>Penandatangan: Nama Kepala Cabang *</label>
                      </div>
                      <input
                        type="text"
                        className="form-input"
                        style={{ fontWeight: 700, color: '#0f172a' }}
                        value={formData.kepalaCabang}
                        onChange={(e) => setFormData({ ...formData, kepalaCabang: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                        <label className="form-label" style={{ margin: 0, fontWeight: 700, color: '#475569' }}>NUP Kepala Cabang *</label>
                      </div>
                      <input
                        type="text"
                        className="form-input"
                        style={{ fontWeight: 700, color: '#0f172a' }}
                        value={formData.nup}
                        onChange={(e) => setFormData({ ...formData, nup: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Form Laporan / Lanjutan */}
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

                  <div className="form-group">
                    <label className="form-label">Status Laporan</label>
                    <select
                      className="form-select"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="Draf">Draf (Disimpan sementara)</option>
                      <option value="Terkirim">Terkirim (Siap diverifikasi)</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                    <button type="button" className="btn btn-secondary" onClick={onClose}>
                      Batal
                    </button>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)', fontWeight: 700 }}
                        onClick={handleSaveAndPrintSurvey}
                      >
                        <Printer size={16} color="var(--accent-primary)" />
                        <span>Simpan & Cetak Surat Tugas</span>
                      </button>
                      <button type="submit" className="btn btn-primary">
                        <Save size={16} />
                        <span>Simpan Laporan Survei Kapal</span>
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <SuratTugasPrintModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        suratTugas={printSuratItem}
      />

      <LaporanPrintModal
        isOpen={isLaporanPrintModalOpen}
        onClose={() => setIsLaporanPrintModalOpen(false)}
        laporan={printLaporanItem}
        suratTugas={suratTugas}
      />
    </ModalPortal>
  );
};
