const { test } = require('@playwright/test');

test('Validação da busca "Pacto Soluções" no Yahoo', async ({ page }) => {
  
  // Acessar o yahoo
  await page.goto('https://search.yahoo.com', {
    timeout: 90000,
    waitUntil: 'domcontentloaded',
  });

  // Buscar por "Pacto Soluções"
  const input = page.locator('#yschsp');
  await input.waitFor({ state: 'visible' });
  await input.fill('Pacto Soluções');
  await input.press('Enter');
  await page.waitForSelector('#results');
  await page.screenshot({ path: 'screenshot/ResultadoYahoo.png', fullPage:true });

  // Procurar site oficial Pacto e confirmar no log
  const links = await page.$$eval('a', (anchors) =>
    anchors.map((a) => a.href)
  );


  const siteEncontrado = links.some((href) =>
    href.includes('sistemapacto.com.br')
  );
  if (siteEncontrado) {
    console.log('✅ Site oficial Pacto encontrado nos resultados!');
  }
});
