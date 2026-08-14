const fs = require('fs');
let content = fs.readFileSync('src/components/Header.jsx', 'utf8');

const oldButton = `<button
          onClick={toggleTheme}
          className="btn-icon secondary"
          title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
        >
          {theme === 'dark' ? <Sun size={17} color="#f59e0b" /> : <Moon size={17} color="#1e3a8a" />}
        </button>`;

const newButton = `<button
          onClick={toggleTheme}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(30, 58, 138, 0.06)',
            border: \`1px solid \${theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(30, 58, 138, 0.15)'}\`,
            padding: '0.4rem 0.75rem',
            borderRadius: '9999px',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            fontWeight: 600,
            fontSize: '0.75rem',
            transition: 'all 0.2s'
          }}
          title={theme === 'dark' ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
        >
          {theme === 'dark' ? (
            <>
              <Sun size={14} color="#f59e0b" />
              <span className="hide-on-mobile">Terang</span>
            </>
          ) : (
            <>
              <Moon size={14} color="#1e3a8a" />
              <span className="hide-on-mobile">Gelap</span>
            </>
          )}
        </button>`;

content = content.replace(oldButton, newButton);
fs.writeFileSync('src/components/Header.jsx', content);
