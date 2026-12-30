// Generated from: features\elements\radio-button.feature
import { test } from "playwright-bdd";

test.describe('Seleção de opções no formulário Radio Button', () => {

  test('Selecionar Yes e apresentar o resultado correspondente', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Radio Button', null, { page }); 
    await When('seleciono a opção de rádio "Yes"', null, { page }); 
    await Then('"Yes" fica selecionado', null, { page }); 
    await And('"Impressive" fica desmarcado', null, { page }); 
    await And('o resultado exibido é "You have selected Yes"', null, { page }); 
  });

  test('Selecionar Impressive e apresentar o resultado correspondente', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Radio Button', null, { page }); 
    await When('seleciono a opção de rádio "Impressive"', null, { page }); 
    await Then('"Impressive" fica selecionado', null, { page }); 
    await And('"Yes" fica desmarcado', null, { page }); 
    await And('o resultado exibido é "You have selected Impressive"', null, { page }); 
  });

  test('Atualizar a seleção ao alternar entre opções habilitadas', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Radio Button', null, { page }); 
    await When('seleciono a opção de rádio "Yes"', null, { page }); 
    await And('seleciono a opção de rádio "Impressive"', null, { page }); 
    await Then('somente "Impressive" fica selecionado', null, { page }); 
    await And('o resultado exibido é "You have selected Impressive"', null, { page }); 
    await When('seleciono a opção de rádio "Yes"', null, { page }); 
    await Then('somente "Yes" fica selecionado', null, { page }); 
    await And('o resultado exibido é "You have selected Yes"', null, { page }); 
  });

  test('Manter No desabilitada sem alterar a seleção atual', async ({ Given, Then, And, page }) => { 
    await Given('que acesso a página Radio Button', null, { page }); 
    await And('seleciono a opção de rádio "Impressive"', null, { page }); 
    await Then('"No" está desabilitada e desmarcada', null, { page }); 
    await And('"Impressive" continua selecionado', null, { page }); 
    await And('o resultado exibido é "You have selected Impressive"', null, { page }); 
  });

  test('Não exibir resultado antes de selecionar uma opção', async ({ Given, Then, And, page }) => { 
    await Given('que acesso a página Radio Button', null, { page }); 
    await Then('nenhuma opção está selecionada', null, { page }); 
    await And('nenhum resultado é exibido', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\radio-button.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Radio Button","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"Quando seleciono a opção de rádio \"Yes\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Yes\"","children":[{"start":28,"value":"Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Então \"Yes\" fica selecionado","stepMatchArguments":[{"group":{"start":0,"value":"\"Yes\"","children":[{"start":1,"value":"Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"E \"Impressive\" fica desmarcado","stepMatchArguments":[{"group":{"start":0,"value":"\"Impressive\"","children":[{"start":1,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"E o resultado exibido é \"You have selected Yes\"","stepMatchArguments":[{"group":{"start":22,"value":"\"You have selected Yes\"","children":[{"start":23,"value":"You have selected Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":14,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Radio Button","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando seleciono a opção de rádio \"Impressive\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Impressive\"","children":[{"start":28,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Então \"Impressive\" fica selecionado","stepMatchArguments":[{"group":{"start":0,"value":"\"Impressive\"","children":[{"start":1,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"E \"Yes\" fica desmarcado","stepMatchArguments":[{"group":{"start":0,"value":"\"Yes\"","children":[{"start":1,"value":"Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"E o resultado exibido é \"You have selected Impressive\"","stepMatchArguments":[{"group":{"start":22,"value":"\"You have selected Impressive\"","children":[{"start":23,"value":"You have selected Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":22,"pickleLine":19,"tags":[],"steps":[{"pwStepLine":23,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Radio Button","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"Quando seleciono a opção de rádio \"Yes\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Yes\"","children":[{"start":28,"value":"Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"E seleciono a opção de rádio \"Impressive\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Impressive\"","children":[{"start":28,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Então somente \"Impressive\" fica selecionado","stepMatchArguments":[{"group":{"start":8,"value":"\"Impressive\"","children":[{"start":9,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"E o resultado exibido é \"You have selected Impressive\"","stepMatchArguments":[{"group":{"start":22,"value":"\"You have selected Impressive\"","children":[{"start":23,"value":"You have selected Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"Quando seleciono a opção de rádio \"Yes\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Yes\"","children":[{"start":28,"value":"Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Então somente \"Yes\" fica selecionado","stepMatchArguments":[{"group":{"start":8,"value":"\"Yes\"","children":[{"start":9,"value":"Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"E o resultado exibido é \"You have selected Yes\"","stepMatchArguments":[{"group":{"start":22,"value":"\"You have selected Yes\"","children":[{"start":23,"value":"You have selected Yes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":33,"pickleLine":29,"tags":[],"steps":[{"pwStepLine":34,"gherkinStepLine":30,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Radio Button","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":31,"keywordType":"Context","textWithKeyword":"E seleciono a opção de rádio \"Impressive\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Impressive\"","children":[{"start":28,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Então \"No\" está desabilitada e desmarcada","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"E \"Impressive\" continua selecionado","stepMatchArguments":[{"group":{"start":0,"value":"\"Impressive\"","children":[{"start":1,"value":"Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"E o resultado exibido é \"You have selected Impressive\"","stepMatchArguments":[{"group":{"start":22,"value":"\"You have selected Impressive\"","children":[{"start":23,"value":"You have selected Impressive","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":41,"pickleLine":36,"tags":[],"steps":[{"pwStepLine":42,"gherkinStepLine":37,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Radio Button","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Então nenhuma opção está selecionada","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"E nenhum resultado é exibido","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: c6871f80