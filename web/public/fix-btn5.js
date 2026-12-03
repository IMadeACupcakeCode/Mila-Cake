const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const lines = content.split('\n');

// Corrigir linha 654 (index 653) - mudar para o comentário correto
// A estrutura atual tem o botão dentro do span bandeja, preciso corrigir

let newLines = lines.slice(0, 653);

// Linha 654 deve ser o comentário do popup, agora vou adicionar corretamente
newLines.push('  <!-- Popup de troca de visual -->');

// Adicionar o popup correto (as linhas 655 em diante)
const popupStart = 656; // índice onde começa o popup visual
const popupEnd = 666; // índice onde termina o popup visual

newLines.push(lines[655]); // div.popup-visual
newLines.push(lines[657]); // div.popup-fundo
newLines.push(lines[658]); // div.popup-caixa
newLines.push(lines[659]); // h2.popup-titulo
newLines.push(lines[660]); // p.popup-sub
newLines.push(lines[661]); // div.popup-grade
newLines.push(lines[662]); // div.popup-acoes
newLines.push(lines[663]); // button.fechar
newLines.push(lines[664]); // </div> (fechando popup-acoes)
newLines.push(lines[665]); // </div> (fechando popup-caixa)

// Manter o restante do arquivo (carregamento etc)
newLines = newLines.concat(lines.slice(667));

const newContent = newLines.join('\n');
fs.writeFileSync('index.html', newContent, 'utf8');
console.log('File updated successfully');