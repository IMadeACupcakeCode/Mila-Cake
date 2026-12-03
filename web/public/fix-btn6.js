const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

// Corrigir a linha 654 que tem o comentário do popup no lugar errado
let newContent = content.replace(
  '  <!-- Botão secreto -->\r\n  <div class="popup-visual oculto"',
  '  <!-- Popup de troca de visual -->\r\n  <div class="popup-visual oculto"'
);

fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');