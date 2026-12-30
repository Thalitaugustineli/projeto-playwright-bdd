// Generated from: features\elements\text-box.feature
import { test } from "playwright-bdd";

test.describe('Preencher o formulário Text Box', () => {

  test('Apresentar todos os dados após um envio válido', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Text Box', null, { page }); 
    await When('preencho o formulário com nome "QA Demo", e-mail "qa.demo@example.com", endereço atual "123 Test Street" e endereço permanente "456 Sample Avenue"', null, { page }); 
    await And('envio o formulário', null, { page }); 
    await Then('são apresentados o nome "QA Demo", o e-mail "qa.demo@example.com", o endereço atual "123 Test Street" e o endereço permanente "456 Sample Avenue"', null, { page }); 
  });

  test('Impedir a apresentação dos dados quando o e-mail é inválido', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Text Box', null, { page }); 
    await When('preencho o formulário com nome "QA Demo", e-mail "email-invalido", endereço atual "123 Test Street" e endereço permanente "456 Sample Avenue"', null, { page }); 
    await And('tento enviar o formulário', null, { page }); 
    await Then('nenhum resultado é apresentado', null, { page }); 
  });

  test('Apresentar somente os campos preenchidos', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Text Box', null, { page }); 
    await When('preencho somente o nome "QA Parcial"', null, { page }); 
    await And('envio o formulário', null, { page }); 
    await Then('somente o nome "QA Parcial" é apresentado', null, { page }); 
  });

  test('Não apresentar resultado ao enviar o formulário vazio', async ({ Given, When, Then, page }) => { 
    await Given('que acesso a página Text Box', null, { page }); 
    await When('envio o formulário sem preencher nenhum campo', null, { page }); 
    await Then('nenhum resultado é apresentado', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\text-box.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Text Box","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"Quando preencho o formulário com nome \"QA Demo\", e-mail \"qa.demo@example.com\", endereço atual \"123 Test Street\" e endereço permanente \"456 Sample Avenue\"","stepMatchArguments":[{"group":{"start":31,"value":"\"QA Demo\"","children":[{"start":32,"value":"QA Demo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":49,"value":"\"qa.demo@example.com\"","children":[{"start":50,"value":"qa.demo@example.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":87,"value":"\"123 Test Street\"","children":[{"start":88,"value":"123 Test Street","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":127,"value":"\"456 Sample Avenue\"","children":[{"start":128,"value":"456 Sample Avenue","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"E envio o formulário","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Então são apresentados o nome \"QA Demo\", o e-mail \"qa.demo@example.com\", o endereço atual \"123 Test Street\" e o endereço permanente \"456 Sample Avenue\"","stepMatchArguments":[{"group":{"start":24,"value":"\"QA Demo\"","children":[{"start":25,"value":"QA Demo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":44,"value":"\"qa.demo@example.com\"","children":[{"start":45,"value":"qa.demo@example.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":84,"value":"\"123 Test Street\"","children":[{"start":85,"value":"123 Test Street","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":126,"value":"\"456 Sample Avenue\"","children":[{"start":127,"value":"456 Sample Avenue","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":13,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Text Box","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"Quando preencho o formulário com nome \"QA Demo\", e-mail \"email-invalido\", endereço atual \"123 Test Street\" e endereço permanente \"456 Sample Avenue\"","stepMatchArguments":[{"group":{"start":31,"value":"\"QA Demo\"","children":[{"start":32,"value":"QA Demo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":49,"value":"\"email-invalido\"","children":[{"start":50,"value":"email-invalido","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":82,"value":"\"123 Test Street\"","children":[{"start":83,"value":"123 Test Street","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":122,"value":"\"456 Sample Avenue\"","children":[{"start":123,"value":"456 Sample Avenue","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"E tento enviar o formulário","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Então nenhum resultado é apresentado","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":20,"tags":[],"steps":[{"pwStepLine":21,"gherkinStepLine":21,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Text Box","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"Quando preencho somente o nome \"QA Parcial\"","stepMatchArguments":[{"group":{"start":24,"value":"\"QA Parcial\"","children":[{"start":25,"value":"QA Parcial","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"E envio o formulário","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Então somente o nome \"QA Parcial\" é apresentado","stepMatchArguments":[{"group":{"start":15,"value":"\"QA Parcial\"","children":[{"start":16,"value":"QA Parcial","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":27,"pickleLine":26,"tags":[],"steps":[{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Text Box","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"Quando envio o formulário sem preencher nenhum campo","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Então nenhum resultado é apresentado","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: c043d582