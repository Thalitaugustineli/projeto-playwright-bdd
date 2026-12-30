import { createBdd } from 'playwright-bdd';
import { PracticeFormPage } from '../../pages/elements/PracticeFormPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Practice Form', async ({ page }) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.acessarPagina();
});

When(
  'informo nome {string}, sobrenome {string}, e-mail {string}, gênero {string} e celular {string}',
  async (
    { page },
    nome: string,
    sobrenome: string,
    email: string,
    genero: 'Male' | 'Female' | 'Other',
    celular: string
  ) => {
    const practiceFormPage = new PracticeFormPage(page);
    await practiceFormPage.preencherDadosObrigatorios(
      nome,
      sobrenome,
      email,
      genero,
      celular
    );
  }
);

When('informo endereço {string}', async ({ page }, endereco: string) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.preencherEndereco(endereco);
});

When('não informo os campos obrigatórios', async ({ page }) => {
  await page.getByRole('textbox', { name: 'First Name' }).waitFor();
});

When('aciono o botão Submit', async ({ page }) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.enviarFormulario();
});

Then('o modal de confirmação é apresentado', async ({ page }) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.validarModalApresentado();
});

Then(
  'são exibidos nome {string}, sobrenome {string}, e-mail {string}, gênero {string} e celular {string}',
  async (
    { page },
    nome: string,
    sobrenome: string,
    email: string,
    genero: 'Male' | 'Female' | 'Other',
    celular: string
  ) => {
    const practiceFormPage = new PracticeFormPage(page);
    await practiceFormPage.validarModalComDados(
      nome,
      sobrenome,
      email,
      genero,
      celular
    );
  }
);

Then('é exibido o endereço {string}', async ({ page }, endereco: string) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.validarModalComEndereco(endereco);
});

Then('o modal de confirmação não é apresentado', async ({ page }) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.validarModalAusente();
});

Then('os campos opcionais são exibidos vazios', async ({ page }) => {
  const practiceFormPage = new PracticeFormPage(page);
  await practiceFormPage.validarCamposOpcionaisVazios();
});
