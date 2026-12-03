const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

let newLines = lines.slice(0, 654); // até linha 653 (</footer>)

// Adicionar comentário e popup correto
newLines.push('  <!-- Popup de troca de visual -->');
newLines.push('  <div class="popup-visual oculto" id="popup-visual" role="dialog" aria-modal="true" aria-labelledby="popup-titulo" aria-describedby="popup-sub" aria-hidden="true">');

// Adicionar o conteúdo do popup (linhas 655-664 atuais = popup-fundo até fechamento)
for (let i = 655; i <= 664; i++) {
  newLines.push(lines[i]);
}

// Fechar o popup
newLines.push('  </div>');

// Resto do arquivo
newLines = newLines.concat(lines.slice(665));

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');