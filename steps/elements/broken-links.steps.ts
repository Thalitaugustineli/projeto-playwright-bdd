import { createBdd } from 'playwright-bdd';
import { BrokenLinksPage } from '../../pages/elements/BrokenLinksPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Broken Links - Images', async ({ page }) => {
  const brokenLinksPage = new BrokenLinksPage(page);
  await brokenLinksPage.acessarPagina();
});

When('clico no link válido', async ({ page }) => {
  const brokenLinksPage = new BrokenLinksPage(page);
  await brokenLinksPage.navegarLinkValido();
});

When('clico no link quebrado', async ({ page }) => {
  const brokenLinksPage = new BrokenLinksPage(page);
  const response = await brokenLinksPage.navegarLinkQuebrado();
  await brokenLinksPage.validarStatus500(response.status());
});

Then('a página inicial do DemoQA é apresentada', async ({ page }) => {
  const brokenLinksPage = new BrokenLinksPage(page);
  await brokenLinksPage.validarHome();
});

Then('a página de destino responde com HTTP 500', async ({ page }) => {
  await page.waitForLoadState('domcontentloaded');
  await new BrokenLinksPage(page).validarUrl500();
});

Then('a página informa que retornou o status 500', async ({ page }) => {
  const brokenLinksPage = new BrokenLinksPage(page);
  await brokenLinksPage.validarMensagem500();
});
