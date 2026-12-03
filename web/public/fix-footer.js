const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

let newLines = lines.slice(0, 652); // linhas 0-651 (até a linha do footer)

/* Linha 652 (índice 651) atual:
 <span class="rodape-direita"><span class="bandeja" aria-hidden="true">v2.0 · 2026<button class="botao-secreto" id="botao-secreto" aria-label="Escolher o visual da Mila" title="Escolher visual">🎨 Visual</button></span><span id="rodape-contexto">Mila · conectando</span></span>

 Deve ficar:
 <span class="rodape-direita"><span class="bandeja" aria-hidden="true">v2.0 · 2026</span><span id="rodape-contexto">Mila · conectando</span><button class="botao-secreto" id="botao-secreto" aria-label="Escolher o visual da Mila" title="Escolher visual">🎨 Visual</button></span>
*/

// Corrigir a estrutura do rodape-direita
newLines[651] = '  <span class="rodape-direita"><span class="bandeja" aria-hidden="true">v2.0 · 2026</span><span id="rodape-contexto">Mila · conectando</span><button class="botao-secreto" id="botao-secreto" aria-label="Escolher o visual da Mila" title="Escolher visual">🎨 Visual</button></span>';

// Linha 653 (índice 652) = </footer>
newLines.push(lines[652]); // </footer>

// Adicionar comentário do popup
newLines.push('  <!-- Popup de troca de visual -->');

// Adicionar o popup (linhas 656-666)
for (let i = 656; i <= 666; i++) {
  newLines.push(lines[i]);
}

// Resto do arquivo
newLines = newLines.concat(lines.slice(667));

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');