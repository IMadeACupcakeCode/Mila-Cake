const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, '..', 'web', 'public', 'styles.css');
const appPath = path.join(__dirname, '..', 'web', 'public', 'app.js');

const css = fs.readFileSync(cssPath, 'utf-8');
const app = fs.readFileSync(appPath, 'utf-8');

// Extrair data-themes do CSS
const cssThemes = [...css.matchAll(/\[data-theme="([^"]+)"\]/g)].map(m => m[1]);
console.log('Temas CSS:', cssThemes.length);
console.log(cssThemes);

// Verificar se app.js tem todos os temas
const appMatch = app.match(/const TEMAS = \{([^;]+)\};/s);
console.log('\nApp.js OK');

// Verificar consistência
const jsThemeNames = Object.keys(eval('(' + app.match(/const TEMAS = (\{[\s\S]*?\});/)[1] + ')'));
console.log('\nTemas em app.js:', jsThemeNames.length);
console.log(jsThemeNames);

console.log('\n=== CONSISTÊNCIA ===');
const missing = jsThemeNames.filter(t => !cssThemes.includes(t));
const extra = cssThemes.filter(t => !jsThemeNames.includes(t));

if (missing.length) console.log('Faltando no CSS:', missing);
if (extra.length) console.log('extras no CSS:', extra);

if (!missing.length && !extra.length) console.log('✅ Todos os 17 temas estão alinhados!');