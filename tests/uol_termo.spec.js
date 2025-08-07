const { test } = require('@playwright/test');

test('Validação da data nos termos de segurança UOL', async ({ page }) => {
  // Abrir site do termo da UOL
  await page.goto('https://sobreuol.noticias.uol.com.br/normas-de-seguranca-e-privacidade', {
    timeout: 90000,
    waitUntil: 'domcontentloaded'
  });

  // Procurar o parágrafo, buscar data e apresentar no log
  const paragrafo = await page.locator('p', { hasText: 'Atualização:' }).first();
  const texto = await paragrafo.textContent();
  const padraoData = /\d{1,2} de \w+ de \d{4}/;
  const data = texto?.match(padraoData);
  await paragrafo.screenshot({ path: 'screenshot/data.png' });


  if (data) {
    console.log(`Data da última atualização: ${data}`);
  }
});
