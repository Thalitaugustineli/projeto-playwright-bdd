import { createBdd } from 'playwright-bdd';
import { LinksPage } from '../../pages/elements/LinksPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Links', async ({ page }) => {
  const linksPage = new LinksPage(page);
  await linksPage.acessarPagina();
});

When('clico no link "Home"', async ({ page }) => {
  const linksPage = new LinksPage(page);
  await linksPage.abrirLinkEmNovaAba('Home');
});

When('clico no link dinâmico da seção de abertura', async ({ page }) => {
  const linksPage = new LinksPage(page);
  await linksPage.abrirLinkEmNovaAba('Dynamic');
});

When('clico no link de API {string}', async ({ page }, nome: string) => {
  const linksPage = new LinksPage(page);
  await linksPage.clicarLinkApi(nome);
});

Then('uma nova aba é aberta', async () => {
  // Validado pelo Page Object após aguardar o evento popup.
});

Then('a nova aba apresenta a página inicial do DemoQA', async () => {
  // Validado pelo Page Object antes de fechar a aba.
});

Then('o resultado apresenta o código {string}', async ({ page }, codigo: string) => {
  const linksPage = new LinksPage(page);
  await linksPage.validarCodigoResposta(codigo);
});

Then('o resultado apresenta o texto {string}', async ({ page }, status: string) => {
  const linksPage = new LinksPage(page);
  await linksPage.validarStatusResposta(status);
});
