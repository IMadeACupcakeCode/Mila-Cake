const { chromium } = require('playwright');

(async () => {
  const erros = [];
  const avisos = [];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('console', (msg) => {
    const t = msg.type();
    const txt = msg.text();
    if (t === 'error') erros.push(txt);
    if (t === 'warning') avisos.push(txt);
  });
  page.on('pageerror', (err) => erros.push('PAGE ERROR: ' + err.message));
  page.on('response', (resp) => {
    if (resp.status() >= 400) erros.push('HTTP ' + resp.status() + ': ' + resp.url());
  });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  // Aguarda o SfxController logar
  await page.waitForTimeout(1000);
  const sfx = await page.evaluate(() => window.SfxController ? 'OK' : 'NAO_DEFINIDO');
  console.log('SfxController:', sfx);
  console.log('Erros de console:', erros.length);
  erros.forEach((e) => console.log('  ERRO:', e.slice(0, 120)));
  console.log('Avisos:', avisos.length);
  await browser.close();
  process.exit(erros.length > 0 ? 1 : 0);
})();
