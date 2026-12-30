import { createBdd } from 'playwright-bdd';
import { DynamicPropertiesPage } from '../../pages/elements/DynamicPropertiesPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Dynamic Properties', async ({ page }) => {
  const dynamicPropertiesPage = new DynamicPropertiesPage(page);
  await dynamicPropertiesPage.acessarPagina();
});

Then(
  'o botão "Will enable 5 seconds" está inicialmente desabilitado',
  async ({ page }) => {
    const dynamicPropertiesPage = new DynamicPropertiesPage(page);
    await dynamicPropertiesPage.validarBotaoDesabilitado('Will enable 5 seconds');
  }
);

When('aguardo cinco segundos', async () => {
  // A sincronização é feita por expect com timeout no Page Object.
});

Then(
  'o botão "Will enable 5 seconds" fica habilitado',
  async ({ page }) => {
    const dynamicPropertiesPage = new DynamicPropertiesPage(page);
    await dynamicPropertiesPage.aguardarHabilitacao('Will enable 5 seconds');
  }
);

Then('o botão "Color Change" possui sua cor original', async ({ page }) => {
  const dynamicPropertiesPage = new DynamicPropertiesPage(page);
  await dynamicPropertiesPage.validarCorOriginal();
});

Then('o texto do botão "Color Change" fica vermelho', async ({ page }) => {
  const dynamicPropertiesPage = new DynamicPropertiesPage(page);
  await dynamicPropertiesPage.aguardarCorVermelha();
});

Then(
  'o botão "Visible After 5 Seconds" está inicialmente oculto',
  async ({ page }) => {
    const dynamicPropertiesPage = new DynamicPropertiesPage(page);
    await dynamicPropertiesPage.validarBotaoOculto('Visible After 5 Seconds');
  }
);

Then(
  'o botão "Visible After 5 Seconds" fica visível',
  async ({ page }) => {
    const dynamicPropertiesPage = new DynamicPropertiesPage(page);
    await dynamicPropertiesPage.aguardarVisibilidade('Visible After 5 Seconds');
  }
);
