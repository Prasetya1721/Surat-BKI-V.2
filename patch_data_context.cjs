const fs = require('fs');

let content = fs.readFileSync('src/context/DataContext.jsx', 'utf8');

if (!content.includes('tarifs')) {
  content = content.replace(
    "import {  INITIAL_SURAT_TUGAS,  INITIAL_KWITANSI_HONOR,  INITIAL_LAPORAN_SURVEI} from '../utils/initialData';",
    "import {  INITIAL_SURAT_TUGAS,  INITIAL_KWITANSI_HONOR,  INITIAL_LAPORAN_SURVEI} from '../utils/initialData';\nimport { LOCATION_TARIFFS } from '../utils/tariffData';"
  );
  
  content = content.replace(
    "const [adminSettings, setAdminSettings] = useState(() => {",
    "const [tarifs, setTarifs] = useState(() => {\n    const saved = localStorage.getItem('st_tarifs');\n    return saved ? JSON.parse(saved) : LOCATION_TARIFFS;\n  });\n\n  const [adminSettings, setAdminSettings] = useState(() => {"
  );
  
  content = content.replace(
    "localStorage.setItem('st_admin_settings', JSON.stringify(adminSettings));\n  }, [adminSettings]);",
    "localStorage.setItem('st_admin_settings', JSON.stringify(adminSettings));\n  }, [adminSettings]);\n\n  useEffect(() => {\n    localStorage.setItem('st_tarifs', JSON.stringify(tarifs));\n  }, [tarifs]);"
  );
  
  content = content.replace(
    "const updateAdminSettings = (newSettings) => {",
    "const addTarif = (data) => {\n    const newTarif = { ...data, id: `t${Date.now()}` };\n    setTarifs([...tarifs, newTarif]);\n  };\n\n  const updateTarif = (id, updatedData) => {\n    setTarifs(tarifs.map(t => t.id === id ? { ...t, ...updatedData } : t));\n  };\n\n  const deleteTarif = (id) => {\n    setTarifs(tarifs.filter(t => t.id !== id));\n  };\n\n  const updateAdminSettings = (newSettings) => {"
  );
  
  content = content.replace(
    "adminSettings,\n    updateAdminSettings,",
    "adminSettings,\n    updateAdminSettings,\n    tarifs,\n    addTarif,\n    updateTarif,\n    deleteTarif,"
  );
  
  fs.writeFileSync('src/context/DataContext.jsx', content);
}
