const { chromium } = require('playwright');

// Skins que precisam de screenshots de abertura (a e b)
const skinsParaAberturas = ['gplus', 'skype', 'clickjogos', 'gartic'];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  console.log('Capturando screenshots de abertura...');
  
  for (const skin of skinsParaAberturas) {
    try {
      await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
      await page.evaluate((s) => document.documentElement.setAttribute('data-theme', s), skin);
      
      // Aguarda o tema carregar
      await page.waitForTimeout(500);
      
      // Captura a.png (apertar ESC para fechar, se houver popup)
      await page.screenshot({ 
        path: `work/qa/aberturas/${skin}-a.png`, 
        fullPage: true 
      });
      console.log(`OK: ${skin}-a.png`);
      
      // Captura b.png (mesma página, versão alternativa - pode ser diferente visual ou com interações)
      // Para aberturas, "-b" geralmente é uma captura adicional com layout mais limpo ou diferente
      await page.reload({ waitUntil: 'networkidle' });
      await page.evaluate((s) => document.documentElement.setAttribute('data-theme', s), skin);
      await page.waitForTimeout(500);
      await page.screenshot({ 
        path: `work/qa/aberturas/${skin}-b.png`, 
        fullPage: true 
      });
      console.log(`OK: ${skin}-b.png`);
    } catch (e) {
      console.error(`Erro em ${skin}:`, e.message);
    }
  }
  
  await browser.close();
  console.log('Concluído!');
})();