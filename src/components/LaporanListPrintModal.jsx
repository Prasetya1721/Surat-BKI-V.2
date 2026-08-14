import React from 'react';
import { X, Printer } from 'lucide-react';
import { useData } from '../context/DataContext';

export const LaporanListPrintModal = ({ data, onClose }) => {
  const { adminSettings } = useData();

  const handlePrint = () => {
    window.print();
  };

  // Group or just display list
  // Usually we show the current month based on data, but let's just use the current month/year for the title,
  // or derive it from the most common date in the data.
  const currentMonth = new Date().toLocaleString('id-ID', { month: 'long', year: 'numeric' }).toUpperCase();

  return (
    <div className="modal-overlay" style={{ zIndex: 9999 }}>
      {/* Non-printable controls */}
      <div className="no-print" style={{ position: 'fixed', top: '20px', right: '20px', display: 'flex', gap: '10px' }}>
        <button className="btn btn-primary" onClick={handlePrint} style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <Printer size={18} /> Cetak
        </button>
        <button className="btn btn-secondary" onClick={onClose} style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.1)', background: '#fff' }}>
          <X size={18} /> Tutup
        </button>
      </div>

      {/* Printable Sheet */}
      <div className="printable-sheet" style={{
        backgroundColor: '#fff',
        color: '#000',
        width: '100%',
        maxWidth: '297mm', // A4 landscape maybe?
        minHeight: '210mm',
        margin: '0 auto',
        padding: '20mm',
        boxSizing: 'border-box',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        fontFamily: '"Times New Roman", Times, serif'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '20px', fontWeight: 'bold', fontSize: '14pt', lineHeight: '1.5' }}>
          <div style={{ textDecoration: 'underline' }}>DAFTAR PERJALANAN DINAS SURVEY</div>
          <div>{adminSettings?.namaCabang || 'CABANG MADYA KLAS PONTIANAK'}</div>
          <div>BULAN {currentMonth}</div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10pt', textAlign: 'center' }}>
          <thead>
            <tr>
              <th style={styles.th}>NO.</th>
              <th style={styles.th}>TANGGAL</th>
              <th style={styles.th}>NAMA KAPAL</th>
              <th style={styles.th}>LOKASI SURVEY</th>
              <th style={styles.th}>NILAI</th>
              <th style={styles.th}>NAMA SURVEY</th>
              <th style={styles.th}>NO AGENDA</th>
              <th style={styles.th}>NO CDA</th>
              <th style={styles.th}>NO.SO</th>
              <th style={styles.th}>NO.WBS</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="10" style={{ ...styles.td, height: '40px' }}>Tidak ada data</td>
              </tr>
            ) : (
              data.map((item, index) => {
                const tanggal = item.tglMulai && item.tglAkhir
                  ? (item.tglMulai === item.tglAkhir ? item.tglMulai : `${item.tglMulai} - ${item.tglAkhir}`)
                  : (item.tglLapor || item.tglMulai || '-');
                  
                return (
                  <tr key={item.id}>
                    <td style={styles.td}>{index + 1}</td>
                    <td style={styles.td}>{tanggal}</td>
                    <td style={styles.td}>{item.namaKapal || '-'}</td>
                    <td style={styles.td}>{item.tempatSurvey || '-'}</td>
                    <td style={styles.td}>{item.nilai || ''}</td>
                    <td style={styles.td}>{item.jenisSurvey || '-'}</td>
                    <td style={styles.td}>{item.agenda || '-'}</td>
                    <td style={styles.td}>{item.noCda || ''}</td>
                    <td style={styles.td}>{item.noOrder || '-'}</td>
                    <td style={styles.td}>{item.noWbs || ''}</td>
                  </tr>
                );
              })
            )}
            {/* Blank rows to match the Excel look if data is few */}
            {Array.from({ length: Math.max(0, 10 - data.length) }).map((_, i) => (
              <tr key={`blank-${i}`}>
                <td style={{ ...styles.td, height: '25px' }}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
                <td style={styles.td}></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          @page {
            size: A4 landscape;
            margin: 10mm;
          }
          body {
            background: #fff;
          }
          .printable-sheet {
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
            max-width: none !important;
            width: 100% !important;
          }
        }
      `}} />
    </div>
  );
};

const styles = {
  th: {
    border: '1px solid #000',
    padding: '8px 4px',
    fontWeight: 'bold',
    verticalAlign: 'middle'
  },
  td: {
    border: '1px solid #000',
    padding: '6px 4px',
    verticalAlign: 'middle',
    wordBreak: 'break-word'
  }
};
