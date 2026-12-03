const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

let newLines = lines.slice(0, 655); // até linha 654 (comentário popup)

// Adicionar popup correto
newLines.push('  <div class="popup-visual oculto" id="popup-visual" role="dialog" aria-modal="true" aria-labelledby="popup-titulo" aria-describedby="popup-sub" aria-hidden="true">');
newLines.push('  <div class="popup-fundo" id="popup-fundo"></div>');
newLines.push('  <div class="popup-caixa" tabindex="-1">');
newLines.push('  <h2 class="popup-titulo" id="popup-titulo">Escolha o visual da Mila.</h2>');
newLines.push('  <p class="popup-sub" id="popup-sub">Cada era mantém os próprios sons.</p>');
newLines.push('  <div class="popup-grade" id="popup-grade"></div>');
newLines.push('  <div class="popup-acoes">');
newLines.push('  <button class="botao" id="popup-fechar" type="button">Fechar</button>');
newLines.push('  </div>');
newLines.push('  </div>');
newLines.push('  </div>');

// Resto do arquivo (pular as linhas 656-664 que estão quebradas)
newLines = newLines.concat(lines.slice(665));

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');