import { createBdd } from 'playwright-bdd';
import { RadioButtonPage } from '../../pages/elements/RadioButtonPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Radio Button', async ({ page }) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.acessarPagina();
});

When('seleciono a opção de rádio {string}', async ({ page }, nome: string) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.selecionarOpcao(nome);
});

Then('{string} fica selecionado', async ({ page }, nome: string) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarOpcaoSelecionada(nome);
});

Then('{string} fica desmarcado', async ({ page }, nome: string) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarOpcaoDesmarcada(nome);
});

Then('somente {string} fica selecionado', async ({ page }, nome: string) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarSomenteOpcaoSelecionada(nome);
});

Then('"No" está desabilitada e desmarcada', async ({ page }) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarNoDesabilitado();
});

Then('{string} continua selecionado', async ({ page }, nome: string) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarOpcaoSelecionada(nome);
});

Then('o resultado exibido é {string}', async ({ page }, texto: string) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarResultado(texto);
});

Then('nenhuma opção está selecionada', async ({ page }) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarNenhumaOpcaoSelecionada();
});

Then('nenhum resultado é exibido', async ({ page }) => {
  const radioButtonPage = new RadioButtonPage(page);
  await radioButtonPage.validarSemResultado();
});
