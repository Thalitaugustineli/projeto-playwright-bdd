import { createBdd } from 'playwright-bdd';
import { ButtonsPage } from '../../pages/elements/ButtonsPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Buttons', async ({ page }) => {
  const buttonsPage = new ButtonsPage(page);
  await buttonsPage.acessarPagina();
});

When('realizo um duplo clique no botão {string}', async ({ page }, nome: string) => {
  const buttonsPage = new ButtonsPage(page);
  await buttonsPage.duploClique(nome);
});

When(
  'realizo um clique com o botão direito no botão {string}',
  async ({ page }, nome: string) => {
    const buttonsPage = new ButtonsPage(page);
    await buttonsPage.cliqueDireito(nome);
  }
);

When('realizo um clique simples no botão {string}', async ({ page }, nome: string) => {
  const buttonsPage = new ButtonsPage(page);
  await buttonsPage.cliqueSimples(nome);
});

Then('a mensagem {string} é apresentada', async ({ page }, texto: string) => {
  const buttonsPage = new ButtonsPage(page);
  await buttonsPage.validarMensagem(texto);
});

Then('a mensagem {string} não é apresentada', async ({ page }, texto: string) => {
  const buttonsPage = new ButtonsPage(page);
  await buttonsPage.validarMensagemAusente(texto);
});

Then('as mensagens das três interações permanecem apresentadas', async ({ page }) => {
  const buttonsPage = new ButtonsPage(page);
  await buttonsPage.validarMensagensDasTresInteracoes();
});
