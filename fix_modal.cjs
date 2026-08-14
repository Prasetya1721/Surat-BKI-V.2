const fs = require('fs');
let content = fs.readFileSync('src/components/LaporanModal.jsx', 'utf8');

// replace the broken block
content = content.replace(
`              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  </div >              <div className="responsive-grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">NILAI (OPSIONAL)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.nilai}
                    onChange={(e) => setFormData({ ...formData, nilai: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">NO CDA</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.noCda}
                    onChange={(e) => setFormData({ ...formData, noCda: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">NO.WBS</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.noWbs}
                    onChange={(e) => setFormData({ ...formData, noWbs: e.target.value })}
                  />
                </div>
              </div><div className="form-group"><label className="form-label">NO.ORDER</label>`,
`              <div className="responsive-grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">NILAI (OPSIONAL)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.nilai}
                    onChange={(e) => setFormData({ ...formData, nilai: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">NO CDA</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.noCda}
                    onChange={(e) => setFormData({ ...formData, noCda: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">NO.WBS</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.noWbs}
                    onChange={(e) => setFormData({ ...formData, noWbs: e.target.value })}
                  />
                </div>
              </div>
              <div className="responsive-grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">NO.ORDER</label>`
);

fs.writeFileSync('src/components/LaporanModal.jsx', content);
