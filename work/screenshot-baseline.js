const { chromium } = require('playwright');

const PAGINAS = [
  { nome: 'comandos',  path: '/' },
  { nome: 'ranking',   path: '/ranking' },
  { nome: 'loja',      path: '/loja' },
  { nome: 'carteira',  path: '/perfil' },
  { nome: 'pokemon',   path: '/pokemon' },
  { nome: 'divulgar',  path: '/divulgar' },
  { nome: 'criadora',  path: '/criadora' },
  { nome: 'referencias', path: '/referencias' },
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const p of PAGINAS) {
    await page.goto(`http://localhost:3000${p.path}`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `work/baseline/${p.nome}-antes.png`, fullPage: true });
    console.log(`OK: ${p.nome} -> work/baseline/${p.nome}-antes.png`);
  }
  await browser.close();
  console.log('Baseline concluída.');
})();
