const fs = require('fs');

let content = fs.readFileSync('src/components/LaporanTable.jsx', 'utf8');

// Import the component
if (!content.includes("LaporanListPrintModal")) {
  content = content.replace(
    "import { LaporanModal } from './LaporanModal';",
    "import { LaporanModal } from './LaporanModal';\nimport { LaporanListPrintModal } from './LaporanListPrintModal';"
  );
}

// Add state
if (!content.includes("isPrintListModalOpen")) {
  content = content.replace(
    "const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);",
    "const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);\n  const [isPrintListModalOpen, setIsPrintListModalOpen] = useState(false);"
  );
}

// Add button
if (!content.includes("Cetak Daftar")) {
  content = content.replace(
    '<span>Export Excel</span>\n          </button>',
    '<span>Export Excel</span>\n          </button>\n          <button\n            className="btn btn-secondary btn-sm"\n            onClick={() => setIsPrintListModalOpen(true)}\n            title="Cetak Daftar Perjalanan Dinas Survey"\n            style={{ borderColor: \'var(--text-secondary)\', color: \'var(--text-primary)\', fontWeight: 700 }}\n          >\n            <Printer size={15} />\n            <span>Cetak Daftar</span>\n          </button>'
  );
}

// Ensure Printer is imported
if (!content.includes("Printer")) {
  content = content.replace(
    "Search, FileSpreadsheet, Plus, FileText, CheckCircle, Clock, AlertCircle, AlertTriangle, Lock, Unlock, ClipboardList, Trash2",
    "Search, FileSpreadsheet, Plus, FileText, CheckCircle, Clock, AlertCircle, AlertTriangle, Lock, Unlock, ClipboardList, Trash2, Printer"
  );
}

// Add Modal render
if (!content.includes("<LaporanListPrintModal")) {
  content = content.replace(
    "{isPrintModalOpen && (",
    "{isPrintListModalOpen && (\n        <LaporanListPrintModal\n          data={filteredData}\n          onClose={() => setIsPrintListModalOpen(false)}\n        />\n      )}\n\n      {isPrintModalOpen && ("
  );
}

fs.writeFileSync('src/components/LaporanTable.jsx', content);
