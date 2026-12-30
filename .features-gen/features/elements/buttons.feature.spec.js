// Generated from: features\elements\buttons.feature
import { test } from "playwright-bdd";

test.describe('Interação com os botões da página Buttons', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a página Buttons', null, { page }); 
  });
  
  test('Reconhecer duplo clique no botão Double Click Me', async ({ When, Then, page }) => { 
    await When('realizo um duplo clique no botão "Double Click Me"', null, { page }); 
    await Then('a mensagem "You have done a double click" é apresentada', null, { page }); 
  });

  test('Reconhecer clique direito no botão Right Click Me', async ({ When, Then, page }) => { 
    await When('realizo um clique com o botão direito no botão "Right Click Me"', null, { page }); 
    await Then('a mensagem "You have done a right click" é apresentada', null, { page }); 
  });

  test('Reconhecer clique simples no botão Click Me', async ({ When, Then, page }) => { 
    await When('realizo um clique simples no botão "Click Me"', null, { page }); 
    await Then('a mensagem "You have done a dynamic click" é apresentada', null, { page }); 
  });

  test('Não reconhecer clique simples como duplo clique', async ({ When, Then, page }) => { 
    await When('realizo um clique simples no botão "Double Click Me"', null, { page }); 
    await Then('a mensagem "You have done a double click" não é apresentada', null, { page }); 
  });

  test('Não reconhecer clique direito como duplo clique', async ({ When, Then, page }) => { 
    await When('realizo um clique com o botão direito no botão "Double Click Me"', null, { page }); 
    await Then('a mensagem "You have done a double click" não é apresentada', null, { page }); 
  });

  test('Não reconhecer clique simples como clique direito', async ({ When, Then, page }) => { 
    await When('realizo um clique simples no botão "Right Click Me"', null, { page }); 
    await Then('a mensagem "You have done a right click" não é apresentada', null, { page }); 
  });

  test('Manter mensagens já apresentadas', async ({ When, Then, And, page }) => { 
    await When('realizo um duplo clique no botão "Double Click Me"', null, { page }); 
    await And('realizo um clique com o botão direito no botão "Right Click Me"', null, { page }); 
    await And('realizo um clique simples no botão "Click Me"', null, { page }); 
    await Then('as mensagens das três interações permanecem apresentadas', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\buttons.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando realizo um duplo clique no botão \"Double Click Me\"","stepMatchArguments":[{"group":{"start":33,"value":"\"Double Click Me\"","children":[{"start":34,"value":"Double Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então a mensagem \"You have done a double click\" é apresentada","stepMatchArguments":[{"group":{"start":11,"value":"\"You have done a double click\"","children":[{"start":12,"value":"You have done a double click","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":15,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"Quando realizo um clique com o botão direito no botão \"Right Click Me\"","stepMatchArguments":[{"group":{"start":47,"value":"\"Right Click Me\"","children":[{"start":48,"value":"Right Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então a mensagem \"You have done a right click\" é apresentada","stepMatchArguments":[{"group":{"start":11,"value":"\"You have done a right click\"","children":[{"start":12,"value":"You have done a right click","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"Quando realizo um clique simples no botão \"Click Me\"","stepMatchArguments":[{"group":{"start":35,"value":"\"Click Me\"","children":[{"start":36,"value":"Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Então a mensagem \"You have done a dynamic click\" é apresentada","stepMatchArguments":[{"group":{"start":11,"value":"\"You have done a dynamic click\"","children":[{"start":12,"value":"You have done a dynamic click","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":25,"pickleLine":20,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"Quando realizo um clique simples no botão \"Double Click Me\"","stepMatchArguments":[{"group":{"start":35,"value":"\"Double Click Me\"","children":[{"start":36,"value":"Double Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então a mensagem \"You have done a double click\" não é apresentada","stepMatchArguments":[{"group":{"start":11,"value":"\"You have done a double click\"","children":[{"start":12,"value":"You have done a double click","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":30,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"Quando realizo um clique com o botão direito no botão \"Double Click Me\"","stepMatchArguments":[{"group":{"start":47,"value":"\"Double Click Me\"","children":[{"start":48,"value":"Double Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Então a mensagem \"You have done a double click\" não é apresentada","stepMatchArguments":[{"group":{"start":11,"value":"\"You have done a double click\"","children":[{"start":12,"value":"You have done a double click","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":35,"pickleLine":28,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"Quando realizo um clique simples no botão \"Right Click Me\"","stepMatchArguments":[{"group":{"start":35,"value":"\"Right Click Me\"","children":[{"start":36,"value":"Right Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Então a mensagem \"You have done a right click\" não é apresentada","stepMatchArguments":[{"group":{"start":11,"value":"\"You have done a right click\"","children":[{"start":12,"value":"You have done a right click","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":40,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Buttons","isBg":true,"stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"Quando realizo um duplo clique no botão \"Double Click Me\"","stepMatchArguments":[{"group":{"start":33,"value":"\"Double Click Me\"","children":[{"start":34,"value":"Double Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"E realizo um clique com o botão direito no botão \"Right Click Me\"","stepMatchArguments":[{"group":{"start":47,"value":"\"Right Click Me\"","children":[{"start":48,"value":"Right Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":43,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"E realizo um clique simples no botão \"Click Me\"","stepMatchArguments":[{"group":{"start":35,"value":"\"Click Me\"","children":[{"start":36,"value":"Click Me","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"Então as mensagens das três interações permanecem apresentadas","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 0d1813c6