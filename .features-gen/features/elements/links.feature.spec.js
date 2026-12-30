// Generated from: features\elements\links.feature
import { test } from "playwright-bdd";

test.describe('Interação com os links da página Links', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a página Links', null, { page }); 
  });
  
  test('Abrir a página Home em nova aba', async ({ When, Then, And, page }) => { 
    await When('clico no link "Home"', null, { page }); 
    await Then('uma nova aba é aberta'); 
    await And('a nova aba apresenta a página inicial do DemoQA'); 
  });

  test('Abrir o link dinâmico em nova aba', async ({ When, Then, And, page }) => { 
    await When('clico no link dinâmico da seção de abertura', null, { page }); 
    await Then('uma nova aba é aberta'); 
    await And('a nova aba apresenta a página inicial do DemoQA'); 
  });

  test.describe('Apresentar o retorno das chamadas de API', () => {

    test('Exemplos: #1', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "Created"', null, { page }); 
      await Then('o resultado apresenta o código "201"', null, { page }); 
      await And('o resultado apresenta o texto "Created"', null, { page }); 
    });

    test('Exemplos: #2', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "No Content"', null, { page }); 
      await Then('o resultado apresenta o código "204"', null, { page }); 
      await And('o resultado apresenta o texto "No Content"', null, { page }); 
    });

    test('Exemplos: #3', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "Moved"', null, { page }); 
      await Then('o resultado apresenta o código "301"', null, { page }); 
      await And('o resultado apresenta o texto "Moved Permanently"', null, { page }); 
    });

    test('Exemplos: #4', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "Bad Request"', null, { page }); 
      await Then('o resultado apresenta o código "400"', null, { page }); 
      await And('o resultado apresenta o texto "Bad Request"', null, { page }); 
    });

    test('Exemplos: #5', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "Unauthorized"', null, { page }); 
      await Then('o resultado apresenta o código "401"', null, { page }); 
      await And('o resultado apresenta o texto "Unauthorized"', null, { page }); 
    });

    test('Exemplos: #6', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "Forbidden"', null, { page }); 
      await Then('o resultado apresenta o código "403"', null, { page }); 
      await And('o resultado apresenta o texto "Forbidden"', null, { page }); 
    });

    test('Exemplos: #7', async ({ When, Then, And, page }) => { 
      await When('clico no link de API "Not Found"', null, { page }); 
      await Then('o resultado apresenta o código "404"', null, { page }); 
      await And('o resultado apresenta o texto "Not Found"', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\links.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando clico no link \"Home\"","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então uma nova aba é aberta","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"E a nova aba apresenta a página inicial do DemoQA","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"Quando clico no link dinâmico da seção de abertura","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Então uma nova aba é aberta","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"E a nova aba apresenta a página inicial do DemoQA","stepMatchArguments":[]}]},
  {"pwTestLine":24,"pickleLine":25,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"Created\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Created\"","children":[{"start":22,"value":"Created","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"201\"","stepMatchArguments":[{"group":{"start":31,"value":"\"201\"","children":[{"start":32,"value":"201","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"Created\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Created\"","children":[{"start":31,"value":"Created","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":30,"pickleLine":26,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"No Content\"","stepMatchArguments":[{"group":{"start":21,"value":"\"No Content\"","children":[{"start":22,"value":"No Content","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"204\"","stepMatchArguments":[{"group":{"start":31,"value":"\"204\"","children":[{"start":32,"value":"204","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"No Content\"","stepMatchArguments":[{"group":{"start":30,"value":"\"No Content\"","children":[{"start":31,"value":"No Content","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":36,"pickleLine":27,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"Moved\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Moved\"","children":[{"start":22,"value":"Moved","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"301\"","stepMatchArguments":[{"group":{"start":31,"value":"\"301\"","children":[{"start":32,"value":"301","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"Moved Permanently\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Moved Permanently\"","children":[{"start":31,"value":"Moved Permanently","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":42,"pickleLine":28,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"Bad Request\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Bad Request\"","children":[{"start":22,"value":"Bad Request","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"400\"","stepMatchArguments":[{"group":{"start":31,"value":"\"400\"","children":[{"start":32,"value":"400","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"Bad Request\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Bad Request\"","children":[{"start":31,"value":"Bad Request","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":48,"pickleLine":29,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"Unauthorized\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Unauthorized\"","children":[{"start":22,"value":"Unauthorized","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":50,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"401\"","stepMatchArguments":[{"group":{"start":31,"value":"\"401\"","children":[{"start":32,"value":"401","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":51,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"Unauthorized\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Unauthorized\"","children":[{"start":31,"value":"Unauthorized","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":54,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"Forbidden\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Forbidden\"","children":[{"start":22,"value":"Forbidden","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":56,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"403\"","stepMatchArguments":[{"group":{"start":31,"value":"\"403\"","children":[{"start":32,"value":"403","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":57,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"Forbidden\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Forbidden\"","children":[{"start":31,"value":"Forbidden","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":60,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Links","isBg":true,"stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando clico no link de API \"Not Found\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Not Found\"","children":[{"start":22,"value":"Not Found","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Então o resultado apresenta o código \"404\"","stepMatchArguments":[{"group":{"start":31,"value":"\"404\"","children":[{"start":32,"value":"404","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"E o resultado apresenta o texto \"Not Found\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Not Found\"","children":[{"start":31,"value":"Not Found","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end

// Source hash: 006018e9