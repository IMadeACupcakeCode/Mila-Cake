const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

// Line 652 (index 651): Adicionar o botão dentro da tag de fechamento do roda-direita
// Line 653 (index 652): Fechamento do footer
// Lines 654-658: Remover (botão secreto fora do footer)

// Modificar linha 652 para incluir o botão antes do fechamento
const botaoHtml = '<button class="botao-secreto" id="botao-secreto" aria-label="Escolher o visual da Mila" title="Escolher visual">🎨 Visual</button>';
lines[651] = lines[651].replace('</span>', botaoHtml + '</span>');

// Remover linhas 654-658 (botão secreto fora do footer)
const newLines = [...lines.slice(0, 653), ...lines.slice(659)];

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');