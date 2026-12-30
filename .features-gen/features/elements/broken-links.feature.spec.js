// Generated from: features\elements\broken-links.feature
import { test } from "playwright-bdd";

test.describe('Navegação em links válidos e quebrados', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a página Broken Links - Images', null, { page }); 
  });
  
  test('Navegar pelo link válido', async ({ When, Then, page }) => { 
    await When('clico no link válido', null, { page }); 
    await Then('a página inicial do DemoQA é apresentada', null, { page }); 
  });

  test('Navegar pelo link quebrado', async ({ When, Then, And, page }) => { 
    await When('clico no link quebrado', null, { page }); 
    await Then('a página de destino responde com HTTP 500', null, { page }); 
    await And('a página informa que retornou o status 500', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\broken-links.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Broken Links - Images","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando clico no link válido","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então a página inicial do DemoQA é apresentada","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Broken Links - Images","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"Quando clico no link quebrado","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então a página de destino responde com HTTP 500","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"E a página informa que retornou o status 500","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: f1cefc93