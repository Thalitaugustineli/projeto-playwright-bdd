// Generated from: features\elements\dynamic-properties.feature
import { test } from "playwright-bdd";

test.describe('Alterações dinâmicas de propriedades', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a página Dynamic Properties', null, { page }); 
  });
  
  test('Habilitar o botão após cinco segundos', async ({ When, Then, page }) => { 
    await Then('o botão "Will enable 5 seconds" está inicialmente desabilitado', null, { page }); 
    await When('aguardo cinco segundos'); 
    await Then('o botão "Will enable 5 seconds" fica habilitado', null, { page }); 
  });

  test('Alterar a cor do texto após cinco segundos', async ({ When, Then, page }) => { 
    await Then('o botão "Color Change" possui sua cor original', null, { page }); 
    await When('aguardo cinco segundos'); 
    await Then('o texto do botão "Color Change" fica vermelho', null, { page }); 
  });

  test('Exibir o botão após cinco segundos', async ({ When, Then, page }) => { 
    await Then('o botão "Visible After 5 Seconds" está inicialmente oculto', null, { page }); 
    await When('aguardo cinco segundos'); 
    await Then('o botão "Visible After 5 Seconds" fica visível', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\dynamic-properties.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Dynamic Properties","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Então o botão \"Will enable 5 seconds\" está inicialmente desabilitado","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"Quando aguardo cinco segundos","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Então o botão \"Will enable 5 seconds\" fica habilitado","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Dynamic Properties","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então o botão \"Color Change\" possui sua cor original","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"Quando aguardo cinco segundos","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Então o texto do botão \"Color Change\" fica vermelho","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Dynamic Properties","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Então o botão \"Visible After 5 Seconds\" está inicialmente oculto","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"Quando aguardo cinco segundos","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Então o botão \"Visible After 5 Seconds\" fica visível","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 9b8a2a2d