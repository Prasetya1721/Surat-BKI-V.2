const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

let replacedFiles = 0;
walkDir('src/components', (file) => {
  if (!file.endsWith('.jsx')) return;
  
  let content = fs.readFileSync(file, 'utf-8');
  let newContent = content;

  // Replace grid styles with classes
  newContent = newContent.replace(/style=\{\{\s*display:\s*'grid',\s*gridTemplateColumns:\s*'1fr 1fr',\s*gap:\s*'([^']+)',?\s*/g, 'className="responsive-grid-2" style={{ gap: \'$1\', ');
  newContent = newContent.replace(/style=\{\{\s*display:\s*'grid',\s*gridTemplateColumns:\s*'1fr 1fr 1fr',\s*gap:\s*'([^']+)',?\s*/g, 'className="responsive-grid-3" style={{ gap: \'$1\', ');
  
  // Some don't have commas at the end if it's the last property, fix syntax error if we added a trailing comma:
  newContent = newContent.replace(/, \}\}/g, ' }}');

  if (content !== newContent) {
    fs.writeFileSync(file, newContent);
    replacedFiles++;
  }
});
console.log(`Replaced in ${replacedFiles} files.`);
