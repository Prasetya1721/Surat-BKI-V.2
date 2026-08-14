const fs = require('fs');

let content = fs.readFileSync('src/components/LaporanModal.jsx', 'utf8');

const additionalFields = `
              <div className="responsive-grid-3" style={{ gap: '1rem', marginBottom: '1rem' }}>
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
`;

content = content.replace(
  '<label className="form-label">NO.ORDER</label>',
  '</div >' + additionalFields + '<div className="form-group"><label className="form-label">NO.ORDER</label>' // Actually, I will replace the responsive-grid-2 block for noOrder and hariLibur
);

fs.writeFileSync('src/components/LaporanModal.jsx', content);
