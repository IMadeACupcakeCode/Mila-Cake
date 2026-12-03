const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

// Corrigir linha 652 (index 651) - mover o botão para fora do span bandeja
// Linha 654 (index 653) - corrigir a estrutura do popup

let newLines = lines.slice(0, 653);

// Linha 654: adicionar comentário do botão e abrir o popup
newLines.push('  <!-- Botão secreto -->');
newLines.push('  <div class="popup-visual oculto" id="popup-visual" role="dialog" aria-modal="true" aria-labelledby="popup-titulo" aria-describedby="popup-sub" aria-hidden="true">');

// Adicionar o resto do popup
const popupContent = `  <div class="popup-fundo" id="popup-fundo"></div>
  <div class="popup-caixa" tabindex="-1">
  <h2 class="popup-titulo" id="popup-titulo">Escolha o visual da Mila.</h2>
  <p class="popup-sub" id="popup-sub">Cada era mantém os próprios sons.</p>
  <div class="popup-grade" id="popup-grade"></div>
  <div class="popup-acoes">
  <button class="botao" id="popup-fechar" type="button">Fechar</button>
  </div>
  </div>
  </div>`.split('\n');

newLines = newLines.concat(popupContent);

// Manter o restante do arquivo (carregamento etc)
newLines = newLines.concat(lines.slice(667));

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');