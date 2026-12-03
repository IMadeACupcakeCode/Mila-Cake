const { chromium } = require('playwright');

const SKINS = ['facebook', 'win98', 'win7', 'vista', 'tumblr', 'google-1999', 'youtube-2008', 'twitter-2012', 'pinterest-2012', 'cn-2000s', 'gplus', 'skype', 'fourshared', 'mediafire', 'friv', 'clickjogos', 'gartic'];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const erros = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') erros.push(msg.text());
  });
  for (const skin of SKINS) {
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
    await page.evaluate((s) => document.documentElement.setAttribute('data-theme', s), skin);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `work/qa/${skin}.png`, fullPage: true });
    console.log(`OK: ${skin}`);
  }
  console.log('Erros de console:', erros.length);
  erros.forEach((e) => console.log('  ERRO:', e.slice(0, 120)));
  await browser.close();
  process.exit(erros.length > 0 ? 1 : 0);
})();
