import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { ModalPortal } from './ModalPortal';

export const TarifModal = ({ isOpen, onClose, editItem, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    rate: 0
  });

  useEffect(() => {
    if (isOpen) {
      if (editItem) {
        setFormData({
          name: editItem.name || '',
          rate: editItem.rate || 0
        });
      } else {
        setFormData({
          name: '',
          rate: 0
        });
      }
    }
  }, [isOpen, editItem]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) {
      alert('Nama lokasi tidak boleh kosong.');
      return;
    }
    onSave(formData);
  };

  return (
    <ModalPortal>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
          <div className="modal-header">
            <h3 className="modal-title">{editItem ? 'Edit Tarif Lokasi' : 'Tambah Tarif Lokasi'}</h3>
            <button className="btn btn-secondary btn-icon" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Nama Lokasi</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tarif (Rp)</label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  className="form-input"
                  value={formData.rate}
                  onChange={(e) => setFormData({ ...formData, rate: Number(e.target.value) || 0 })}
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Batal</button>
              <button type="submit" className="btn btn-primary">
                <Save size={16} /> Simpan
              </button>
            </div>
          </form>
        </div>
      </div>
    </ModalPortal>
  );
};
