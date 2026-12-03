const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

// Remover linha 655 (comentário duplicado)
let newLines = [...lines.slice(0, 655), ...lines.slice(656)];

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');