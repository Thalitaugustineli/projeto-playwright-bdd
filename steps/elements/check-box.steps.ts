import { createBdd } from 'playwright-bdd';
import { CheckBoxPage } from '../../pages/elements/CheckBoxPage';

const { Given, When, Then } = createBdd();

function parseNames(names: string) {
  return names.split(',').map((name) => name.trim());
}

Given('que acesso a página Check Box', async ({ page }) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.acessarPagina();
});

When('expando o grupo {string}', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.expandirGrupo(nome);
});

When('recolho o grupo {string}', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.recolherGrupo(nome);
});

When('expando toda a árvore', async ({ page }) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.expandirTodaArvore();
});

When('seleciono os itens {string}', async ({ page }, nomes: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.selecionarItens(parseNames(nomes));
});

When('seleciono {string}', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.selecionarItens([nome]);
});

When('desmarco {string}', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.desmarcarItens([nome]);
});

Then('o item {string} está visível', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarItemVisivel(nome);
});

Then('todos os descendentes de Home ficam ocultos', async ({ page }) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarDescendentesDeHomeOcultos();
});

Then('os checkboxes {string} ficam selecionados', async ({ page }, nomes: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxesSelecionados(parseNames(nomes));
});

Then('os checkboxes {string} ficam desmarcados', async ({ page }, nomes: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxesDesmarcados(parseNames(nomes));
});

Then('todos os checkboxes ficam selecionados', async ({ page }) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxesSelecionados(
    parseNames(
      'Home, Desktop, Notes, Commands, Documents, WorkSpace, React, Angular, Veu, Office, Public, Private, Classified, General, Downloads, Word File.doc, Excel File.doc'
    )
  );
});

Then('o checkbox {string} fica selecionado', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxesSelecionados([nome]);
});

Then('o checkbox {string} fica desmarcado', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxesDesmarcados([nome]);
});

Then('o checkbox {string} fica intermediário', async ({ page }, nome: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxIntermediario(nome);
});

Then('os checkboxes {string} ficam intermediários', async ({ page }, nomes: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarCheckboxesIntermediarios(parseNames(nomes));
});

Then('a saída contém exatamente {string}', async ({ page }, nomes: string) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarResultados(parseNames(nomes));
});

Then('a saída não contém itens selecionados', async ({ page }) => {
  const checkBoxPage = new CheckBoxPage(page);
  await checkBoxPage.validarSemResultados();
});
