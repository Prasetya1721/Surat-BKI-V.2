import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2, MapPin, Search, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';
import { formatRupiah } from '../utils/formatters';
import { TarifModal } from './TarifModal';

export const TarifTable = () => {
  const { tarifs, addTarif, updateTarif, deleteTarif } = useData();
  const { role } = useAuth();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  const canEdit = role === 'admin' || role === 'kacab' || role === 'finance';

  const filteredAndSorted = useMemo(() => {
    let result = (tarifs || []).filter(t => 
      t.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    
    return result;
  }, [tarifs, searchTerm, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleOpenAdd = () => {
    setEditItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Yakin ingin menghapus tarif ini? Data terkait di surat tugas/laporan mungkin terpengaruh.')) {
      deleteTarif(id);
    }
  };

  const handleSave = (data) => {
    if (editItem) {
      updateTarif(editItem.id, data);
    } else {
      addTarif(data);
    }
    setIsModalOpen(false);
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) return <ArrowUpDown size={14} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />;
    return sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
  };

  return (
    <div className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '1.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="card-title" style={{ fontSize: '1.25rem', marginBottom: '0.25rem', fontWeight: 700 }}>Daftar Tarif Transport Dalam Tugas</h2>
          <p className="card-subtitle" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Pengaturan referensi tarif lokasi survei (Cabang Madya Klas Pontianak)
          </p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={handleOpenAdd} style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}>
            <Plus size={18} />
            <span style={{ fontWeight: 600 }}>Tambah Tarif</span>
          </button>
        )}
      </div>

      {/* Toolbar (Search) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '350px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-input" 
            placeholder="Cari lokasi survei..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              paddingLeft: '38px', 
              borderRadius: '8px', 
              border: '1px solid var(--border-color)', 
              backgroundColor: 'var(--bg-secondary)',
              width: '100%'
            }}
          />
        </div>
        
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Menampilkan <strong style={{  }}>{filteredAndSorted.length}</strong> dari <strong style={{  }}>{tarifs.length}</strong> lokasi
        </div>
      </div>

      {/* Table Section */}
      <div className="table-responsive" style={{ borderRadius: '10px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        <table className="table" style={{ margin: 0, width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '2px solid var(--border-color)' }}>
            <tr>
              <th className="hide-on-mobile" style={{ width: '60px', textAlign: 'center', padding: '1rem', fontWeight: 700, color: "var(--text-primary)" }}>No</th>
              <th 
                style={{ cursor: 'pointer', userSelect: 'none', padding: '1rem', fontWeight: 700, color: "var(--text-primary)" }}
                onClick={() => handleSort('name')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Lokasi (Tujuan - Rincian) <SortIcon columnKey="name" />
                </div>
              </th>
              <th 
                style={{ textAlign: 'right', cursor: 'pointer', userSelect: 'none', padding: '1rem', fontWeight: 700, color: "var(--text-primary)" }}
                onClick={() => handleSort('rate')}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem' }}>
                  <SortIcon columnKey="rate" /> Tarif Transport (Rp)
                </div>
              </th>
              {canEdit && <th style={{ textAlign: 'center', width: '120px', padding: '1rem', fontWeight: 700, color: "var(--text-primary)" }}>Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan={canEdit ? 4 : 3} className="table-empty" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                  <div className="table-empty-icon" style={{ marginBottom: '1rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'center' }}>
                    <MapPin size={48} opacity={0.3} />
                  </div>
                  <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: '0.25rem' }}>Tidak ada data tarif ditemukan</p>
                  {searchTerm && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Coba gunakan kata kunci pencarian yang lain.</p>}
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((item, index) => (
                <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }}>
                  <td className="hide-on-mobile" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>{index + 1}</td>
                  <td style={{ fontWeight: 700, color: "var(--text-primary)", padding: '1rem' }}>{item.name}</td>
                  <td style={{ textAlign: 'right', padding: '1rem' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.35rem 0.85rem',
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '0.95rem',
                      fontWeight: 700, color: "var(--text-primary)",
                      
                    }}>
                      {formatRupiah(item.rate)}
                    </span>
                  </td>
                  {canEdit && (
                    <td style={{ padding: '1rem' }}>
                      <div className="action-buttons" style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                        <button
                          className="btn-icon secondary"
                          onClick={() => handleOpenEdit(item)}
                          title="Edit Tarif"
                          style={{ 
                            padding: '0.4rem', 
                            borderRadius: '6px',
                            
                            
                          }}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          className="btn-icon danger"
                          onClick={() => handleDelete(item.id)}
                          title="Hapus Tarif"
                          style={{ 
                            padding: '0.4rem', 
                            borderRadius: '6px',
                            
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TarifModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editItem={editItem}
        onSave={handleSave}
      />
    </div>
  );
};
