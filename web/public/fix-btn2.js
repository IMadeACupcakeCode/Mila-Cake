const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

// Corrigir linha 654 (index 653) - adicionar a tag de abertura do popup
// O conteúdo atual está quebrado, então vou reconstruir as partes

// Manter linhas 0-653 (inclusive o footer)
let newLines = lines.slice(0, 654).slice(0, -1); // remover última linha (vazia ou popup-quebrado)

// Adicionar o popup correto
const popupLines = `
  <!-- Popup de troca de visual -->
  <div class="popup-visual oculto" id="popup-visual" role="dialog" aria-modal="true" aria-labelledby="popup-titulo" aria-describedby="popup-sub" aria-hidden="true">
  <div class="popup-fundo" id="popup-fundo"></div>
  <div class="popup-caixa" tabindex="-1">
  <h2 class="popup-titulo" id="popup-titulo">Escolha o visual da Mila.</h2>
  <p class="popup-sub" id="popup-sub">Cada era mantém os próprios sons.</p>
  <div class="popup-grade" id="popup-grade"></div>
  <div class="popup-acoes">
  <button class="botao" id="popup-fechar" type="button">Fechar</button>
  </div>
  </div>
  </div>
`.trim().split('\n');

newLines = newLines.concat(popupLines);

// Manter o restante do arquivo (carregamento etc)
newLines = newLines.concat(lines.slice(664));

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');