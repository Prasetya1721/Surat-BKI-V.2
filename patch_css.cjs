const fs = require('fs');

let content = fs.readFileSync('src/index.css', 'utf8');

// Replace the root variables
const newRoot = `:root {
  /* Administrative Precision Design System - Light Theme (Default) */
  --bg-main: #F8FAFC;
  --bg-card: #ffffff;
  --bg-card-hover: #f1f5f9;
  --bg-card-solid: #ffffff;
  --bg-modal: #ffffff;
  --bg-glass: rgba(248, 250, 252, 0.85);
  --border-color: #e2e8f0;
  --border-color-strong: #cbd5e1;
  
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --text-muted: #94a3b8;
  
  /* Administrative Precision Colors */
  --accent-primary: #1E3A8A;
  --accent-primary-hover: #172554;
  --accent-secondary: #64748B;
  --accent-tertiary: #10B981;
  --accent-light: rgba(30, 58, 138, 0.08);

  --status-pending-bg: rgba(245, 158, 11, 0.12);
  --status-pending-text: #b45309;
  --status-pending-border: rgba(245, 158, 11, 0.3);
  
  --status-running-bg: rgba(30, 58, 138, 0.1);
  --status-running-text: #1E3A8A;
  --status-running-border: rgba(30, 58, 138, 0.25);
  
  --status-completed-bg: rgba(16, 185, 129, 0.12);
  --status-completed-text: #10B981;
  --status-completed-border: rgba(16, 185, 129, 0.35);
  
  --status-danger-bg: rgba(239, 68, 68, 0.12);
  --status-danger-text: #b91c1c;
  --status-danger-border: rgba(239, 68, 68, 0.3);

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 14px rgba(0, 0, 0, 0.05);
  --shadow-lg: 0 10px 30px rgba(0, 0, 0, 0.08);
  --shadow-glow: 0 0 20px rgba(30, 58, 138, 0.15);
  
  --radius-sm: 4px;   /* For buttons and inputs (Sharp) */
  --radius-md: 6px;   /* For small containers */
  --radius-lg: 16px;  /* For cards and modals (Soft) */
  --radius-full: 9999px;

  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

[data-theme='dark'] {
  /* Administrative Precision Design System - Dark Theme */
  --bg-main: #0f172a;
  --bg-card: #1e293b;
  --bg-card-hover: #334155;
  --bg-card-solid: #1e293b;
  --bg-modal: #1e293b;
  --bg-glass: rgba(30, 41, 59, 0.85);
  --border-color: rgba(255, 255, 255, 0.1);
  --border-color-strong: rgba(255, 255, 255, 0.2);
  
  --text-primary: #F8FAFC;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  
  --accent-primary: #3b82f6; /* Lighter primary for dark mode legibility */
  --accent-primary-hover: #60a5fa;
  --accent-secondary: #94a3b8;
  --accent-tertiary: #34d399; /* Lighter emerald */
  --accent-light: rgba(59, 130, 246, 0.15);
}`;

content = content.replace(/:root \{[\s\S]*?\}\n\n\[data-theme='light'\] \{[\s\S]*?\}/, newRoot);

// Ensure the radius for buttons matches the image (sharp corners)
// In the image, buttons have very sharp corners, almost square.
// .btn { ... border-radius: var(--radius-sm); ... }
// I will just use the --radius-sm for buttons, inputs, and icon containers.

content = content.replace(/border-radius: var\(--radius-md\);/g, "border-radius: var(--radius-sm);");
// wait, cards should still use --radius-lg or --radius-md.
// Let's manually replace .btn { border-radius: var(--radius-md) } to --radius-sm.

fs.writeFileSync('src/index.css', content);
