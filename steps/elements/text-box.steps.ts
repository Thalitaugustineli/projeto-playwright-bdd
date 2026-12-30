
import { createBdd } from 'playwright-bdd';
import { TextBoxPage } from '../../pages/elements/TextBoxPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Text Box', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.acessarPagina();
});

When(
  'preencho o formulário com nome {string}, e-mail {string}, endereço atual {string} e endereço permanente {string}',
  async ({ page }, nome: string, email: string, atual: string, permanente: string) => {
    const textBoxPage = new TextBoxPage(page);
    await textBoxPage.preencherNome(nome);
    await textBoxPage.preencherEmail(email);
    await textBoxPage.preencherEnderecoAtual(atual);
    await textBoxPage.preencherEnderecoPermanente(permanente);
  }
);

When('preencho somente o nome {string}', async ({ page }, nome: string) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.preencherNome(nome);
});

When('envio o formulário sem preencher nenhum campo', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.enviarFormulario();
});

When('envio o formulário', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.enviarFormulario();
});

When('tento enviar o formulário', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.enviarFormulario();
});

Then(
  'são apresentados o nome {string}, o e-mail {string}, o endereço atual {string} e o endereço permanente {string}',
  async ({ page }, nome: string, email: string, atual: string, permanente: string) => {
    const textBoxPage = new TextBoxPage(page);
    await textBoxPage.validarDados(nome, email, atual, permanente);
  }
);

Then('somente o nome {string} é apresentado', async ({ page }, nome: string) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.validarSomenteNome(nome);
});

Then('nenhum resultado é apresentado', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);
  await textBoxPage.validarSemResultado();
});
