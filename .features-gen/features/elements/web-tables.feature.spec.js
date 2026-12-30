// Generated from: features\elements\web-tables.feature
import { test } from "playwright-bdd";

test.describe('Gerenciar registros na tabela Web Tables', () => {

  test('Exibir os registros iniciais', async ({ Given, Then, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await Then('a tabela contém 3 registros', null, { page }); 
  });

  test('Cadastrar registro com dados válidos', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await When('abro o formulário de cadastro', null, { page }); 
    await And('preencho o formulário com dados válidos', null, { page }); 
    await And('envio o cadastro', null, { page }); 
    await Then('o formulário de cadastro é fechado', null, { page }); 
    await And('o registro "BDDCreate" aparece com todos os dados informados', null, { page }); 
  });

  test.describe('Impedir cadastro quando falta um campo obrigatório', () => {

    test('Exemplos: #1', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho os campos válidos exceto "First Name"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "RequiredCheck" não é cadastrado', null, { page }); 
    });

    test('Exemplos: #2', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho os campos válidos exceto "Last Name"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "RequiredCheck" não é cadastrado', null, { page }); 
    });

    test('Exemplos: #3', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho os campos válidos exceto "Email"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "RequiredCheck" não é cadastrado', null, { page }); 
    });

    test('Exemplos: #4', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho os campos válidos exceto "Age"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "RequiredCheck" não é cadastrado', null, { page }); 
    });

    test('Exemplos: #5', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho os campos válidos exceto "Salary"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "RequiredCheck" não é cadastrado', null, { page }); 
    });

    test('Exemplos: #6', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho os campos válidos exceto "Department"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "RequiredCheck" não é cadastrado', null, { page }); 
    });

  });

  test('Recusar endereço de e-mail fora do padrão aceito', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await When('abro o formulário de cadastro', null, { page }); 
    await And('preencho o formulário com dados válidos', null, { page }); 
    await And('preencho o campo "Email" com "qa+alias@example.com"', null, { page }); 
    await And('envio o cadastro', null, { page }); 
    await Then('o formulário de cadastro permanece aberto', null, { page }); 
    await And('o registro "BDDCreate" não é cadastrado', null, { page }); 
  });

  test.describe('Recusar caracteres não numéricos em Age e Salary', () => {

    test('Exemplos: #1', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho o formulário com dados válidos', null, { page }); 
      await And('preencho o campo "Age" com "ab"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "BDDCreate" não é cadastrado', null, { page }); 
    });

    test('Exemplos: #2', async ({ Given, When, Then, And, page }) => { 
      await Given('que acesso a página Web Tables', null, { page }); 
      await When('abro o formulário de cadastro', null, { page }); 
      await And('preencho o formulário com dados válidos', null, { page }); 
      await And('preencho o campo "Salary" com "abcdefghij"', null, { page }); 
      await And('envio o cadastro', null, { page }); 
      await Then('o formulário de cadastro permanece aberto', null, { page }); 
      await And('o registro "BDDCreate" não é cadastrado', null, { page }); 
    });

  });

  test('Aplicar os limites máximos dos campos', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await When('abro o formulário de cadastro', null, { page }); 
    await And('preencho os campos com valores acima dos limites', null, { page }); 
    await And('envio o cadastro', null, { page }); 
    await Then('o registro com os valores limitados aparece na tabela', null, { page }); 
  });

  test('Pesquisar por trecho sem diferenciar maiúsculas e minúsculas', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await And('a tabela contém o registro de teste "SearchTarget"', null, { page }); 
    await When('pesquiso por "SEARCHTARGET"', null, { page }); 
    await Then('o registro "SearchTarget" aparece na tabela', null, { page }); 
    await And('a tabela contém 1 registro', null, { page }); 
  });

  test('Pesquisar sem correspondências', async ({ Given, When, Then, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await When('pesquiso por "no-match-bdd"', null, { page }); 
    await Then('nenhuma linha de registro é exibida', null, { page }); 
  });

  test('Editar registro existente', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await And('a tabela contém o registro de teste "EditTarget"', null, { page }); 
    await When('edito o registro "EditTarget"', null, { page }); 
    await Then('o formulário contém os dados atuais do registro "EditTarget"', null, { page }); 
    await When('preencho o campo "Department" com "Updated QA"', null, { page }); 
    await And('envio o cadastro', null, { page }); 
    await Then('o registro atualizado aparece na tabela', null, { page }); 
    await And('a tabela contém 4 registros', null, { page }); 
  });

  test('Navegar entre páginas e alterar o page size', async ({ Given, When, Then, And, page }) => { 
    await Given('que acesso a página Web Tables', null, { page }); 
    await And('a tabela contém onze registros de teste', null, { page }); 
    await Then('o paginador mostra "1 of 2"', null, { page }); 
    await And('os botões "First, Previous" estão desabilitados', null, { page }); 
    await And('os botões "Next, Last" estão habilitados', null, { page }); 
    await When('avanço uma página', null, { page }); 
    await Then('o paginador mostra "2 of 2"', null, { page }); 
    await And('o registro "Page08" aparece na tabela', null, { page }); 
    await And('os botões "First, Previous" estão habilitados', null, { page }); 
    await And('os botões "Next, Last" estão desabilitados', null, { page }); 
    await When('volto uma página', null, { page }); 
    await Then('o paginador mostra "1 of 2"', null, { page }); 
    await When('vou à última página', null, { page }); 
    await Then('o paginador mostra "2 of 2"', null, { page }); 
    await When('vou à primeira página', null, { page }); 
    await Then('o paginador mostra "1 of 2"', null, { page }); 
    await When('altero o page size para 20', null, { page }); 
    await Then('a tabela contém 11 registros', null, { page }); 
    await And('o paginador mostra "1 of 1"', null, { page }); 
    await And('os botões "First, Previous, Next, Last" estão desabilitados', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\web-tables.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Então a tabela contém 3 registros","stepMatchArguments":[{"group":{"start":16,"value":"3"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":11,"pickleLine":9,"tags":[],"steps":[{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"E preencho o formulário com dados válidos","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro é fechado","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"E o registro \"BDDCreate\" aparece com todos os dados informados","stepMatchArguments":[{"group":{"start":11,"value":"\"BDDCreate\"","children":[{"start":12,"value":"BDDCreate","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":22,"pickleLine":27,"tags":[],"steps":[{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"E preencho os campos válidos exceto \"First Name\"","stepMatchArguments":[{"group":{"start":34,"value":"\"First Name\"","children":[{"start":35,"value":"First Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E o registro \"RequiredCheck\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"RequiredCheck\"","children":[{"start":12,"value":"RequiredCheck","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":31,"pickleLine":28,"tags":[],"steps":[{"pwStepLine":32,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"E preencho os campos válidos exceto \"Last Name\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Last Name\"","children":[{"start":35,"value":"Last Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E o registro \"RequiredCheck\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"RequiredCheck\"","children":[{"start":12,"value":"RequiredCheck","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":40,"pickleLine":29,"tags":[],"steps":[{"pwStepLine":41,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"E preencho os campos válidos exceto \"Email\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Email\"","children":[{"start":35,"value":"Email","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E o registro \"RequiredCheck\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"RequiredCheck\"","children":[{"start":12,"value":"RequiredCheck","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":49,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":50,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"E preencho os campos válidos exceto \"Age\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Age\"","children":[{"start":35,"value":"Age","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":53,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E o registro \"RequiredCheck\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"RequiredCheck\"","children":[{"start":12,"value":"RequiredCheck","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":58,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":59,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"E preencho os campos válidos exceto \"Salary\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Salary\"","children":[{"start":35,"value":"Salary","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":62,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E o registro \"RequiredCheck\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"RequiredCheck\"","children":[{"start":12,"value":"RequiredCheck","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":67,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":68,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"E preencho os campos válidos exceto \"Department\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Department\"","children":[{"start":35,"value":"Department","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":71,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E o registro \"RequiredCheck\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"RequiredCheck\"","children":[{"start":12,"value":"RequiredCheck","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":78,"pickleLine":34,"tags":[],"steps":[{"pwStepLine":79,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":80,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":81,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"E preencho o formulário com dados válidos","stepMatchArguments":[]},{"pwStepLine":82,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"E preencho o campo \"Email\" com \"qa+alias@example.com\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Email\"","children":[{"start":18,"value":"Email","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":29,"value":"\"qa+alias@example.com\"","children":[{"start":30,"value":"qa+alias@example.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":83,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":40,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"E o registro \"BDDCreate\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"BDDCreate\"","children":[{"start":12,"value":"BDDCreate","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":90,"pickleLine":54,"tags":[],"steps":[{"pwStepLine":91,"gherkinStepLine":44,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":92,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":93,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"E preencho o formulário com dados válidos","stepMatchArguments":[]},{"pwStepLine":94,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"E preencho o campo \"Age\" com \"ab\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Age\"","children":[{"start":18,"value":"Age","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":27,"value":"\"ab\"","children":[{"start":28,"value":"ab","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":95,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"E o registro \"BDDCreate\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"BDDCreate\"","children":[{"start":12,"value":"BDDCreate","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":100,"pickleLine":55,"tags":[],"steps":[{"pwStepLine":101,"gherkinStepLine":44,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"E preencho o formulário com dados válidos","stepMatchArguments":[]},{"pwStepLine":104,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"E preencho o campo \"Salary\" com \"abcdefghij\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Salary\"","children":[{"start":18,"value":"Salary","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":30,"value":"\"abcdefghij\"","children":[{"start":31,"value":"abcdefghij","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":105,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":106,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Então o formulário de cadastro permanece aberto","stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"E o registro \"BDDCreate\" não é cadastrado","stepMatchArguments":[{"group":{"start":11,"value":"\"BDDCreate\"","children":[{"start":12,"value":"BDDCreate","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":112,"pickleLine":57,"tags":[],"steps":[{"pwStepLine":113,"gherkinStepLine":58,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"Quando abro o formulário de cadastro","stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":60,"keywordType":"Action","textWithKeyword":"E preencho os campos com valores acima dos limites","stepMatchArguments":[]},{"pwStepLine":116,"gherkinStepLine":61,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":117,"gherkinStepLine":62,"keywordType":"Outcome","textWithKeyword":"Então o registro com os valores limitados aparece na tabela","stepMatchArguments":[]}]},
  {"pwTestLine":120,"pickleLine":64,"tags":[],"steps":[{"pwStepLine":121,"gherkinStepLine":65,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":122,"gherkinStepLine":66,"keywordType":"Context","textWithKeyword":"E a tabela contém o registro de teste \"SearchTarget\"","stepMatchArguments":[{"group":{"start":36,"value":"\"SearchTarget\"","children":[{"start":37,"value":"SearchTarget","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":123,"gherkinStepLine":67,"keywordType":"Action","textWithKeyword":"Quando pesquiso por \"SEARCHTARGET\"","stepMatchArguments":[{"group":{"start":13,"value":"\"SEARCHTARGET\"","children":[{"start":14,"value":"SEARCHTARGET","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":124,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"Então o registro \"SearchTarget\" aparece na tabela","stepMatchArguments":[{"group":{"start":11,"value":"\"SearchTarget\"","children":[{"start":12,"value":"SearchTarget","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":125,"gherkinStepLine":69,"keywordType":"Outcome","textWithKeyword":"E a tabela contém 1 registro","stepMatchArguments":[{"group":{"start":16,"value":"1"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":128,"pickleLine":71,"tags":[],"steps":[{"pwStepLine":129,"gherkinStepLine":72,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":130,"gherkinStepLine":73,"keywordType":"Action","textWithKeyword":"Quando pesquiso por \"no-match-bdd\"","stepMatchArguments":[{"group":{"start":13,"value":"\"no-match-bdd\"","children":[{"start":14,"value":"no-match-bdd","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":131,"gherkinStepLine":74,"keywordType":"Outcome","textWithKeyword":"Então nenhuma linha de registro é exibida","stepMatchArguments":[]}]},
  {"pwTestLine":134,"pickleLine":76,"tags":[],"steps":[{"pwStepLine":135,"gherkinStepLine":77,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":136,"gherkinStepLine":78,"keywordType":"Context","textWithKeyword":"E a tabela contém o registro de teste \"EditTarget\"","stepMatchArguments":[{"group":{"start":36,"value":"\"EditTarget\"","children":[{"start":37,"value":"EditTarget","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":137,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"Quando edito o registro \"EditTarget\"","stepMatchArguments":[{"group":{"start":17,"value":"\"EditTarget\"","children":[{"start":18,"value":"EditTarget","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":138,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"Então o formulário contém os dados atuais do registro \"EditTarget\"","stepMatchArguments":[{"group":{"start":48,"value":"\"EditTarget\"","children":[{"start":49,"value":"EditTarget","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":139,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"Quando preencho o campo \"Department\" com \"Updated QA\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Department\"","children":[{"start":18,"value":"Department","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":34,"value":"\"Updated QA\"","children":[{"start":35,"value":"Updated QA","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":140,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":141,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Então o registro atualizado aparece na tabela","stepMatchArguments":[]},{"pwStepLine":142,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"E a tabela contém 4 registros","stepMatchArguments":[{"group":{"start":16,"value":"4"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":145,"pickleLine":86,"tags":[],"steps":[{"pwStepLine":146,"gherkinStepLine":87,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Web Tables","stepMatchArguments":[]},{"pwStepLine":147,"gherkinStepLine":88,"keywordType":"Context","textWithKeyword":"E a tabela contém onze registros de teste","stepMatchArguments":[]},{"pwStepLine":148,"gherkinStepLine":89,"keywordType":"Outcome","textWithKeyword":"Então o paginador mostra \"1 of 2\"","stepMatchArguments":[{"group":{"start":19,"value":"\"1 of 2\"","children":[{"start":20,"value":"1 of 2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":149,"gherkinStepLine":90,"keywordType":"Outcome","textWithKeyword":"E os botões \"First, Previous\" estão desabilitados","stepMatchArguments":[{"group":{"start":10,"value":"\"First, Previous\"","children":[{"start":11,"value":"First, Previous","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":150,"gherkinStepLine":91,"keywordType":"Outcome","textWithKeyword":"E os botões \"Next, Last\" estão habilitados","stepMatchArguments":[{"group":{"start":10,"value":"\"Next, Last\"","children":[{"start":11,"value":"Next, Last","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":151,"gherkinStepLine":92,"keywordType":"Action","textWithKeyword":"Quando avanço uma página","stepMatchArguments":[]},{"pwStepLine":152,"gherkinStepLine":93,"keywordType":"Outcome","textWithKeyword":"Então o paginador mostra \"2 of 2\"","stepMatchArguments":[{"group":{"start":19,"value":"\"2 of 2\"","children":[{"start":20,"value":"2 of 2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":153,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"E o registro \"Page08\" aparece na tabela","stepMatchArguments":[{"group":{"start":11,"value":"\"Page08\"","children":[{"start":12,"value":"Page08","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":154,"gherkinStepLine":95,"keywordType":"Outcome","textWithKeyword":"E os botões \"First, Previous\" estão habilitados","stepMatchArguments":[{"group":{"start":10,"value":"\"First, Previous\"","children":[{"start":11,"value":"First, Previous","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":155,"gherkinStepLine":96,"keywordType":"Outcome","textWithKeyword":"E os botões \"Next, Last\" estão desabilitados","stepMatchArguments":[{"group":{"start":10,"value":"\"Next, Last\"","children":[{"start":11,"value":"Next, Last","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":156,"gherkinStepLine":97,"keywordType":"Action","textWithKeyword":"Quando volto uma página","stepMatchArguments":[]},{"pwStepLine":157,"gherkinStepLine":98,"keywordType":"Outcome","textWithKeyword":"Então o paginador mostra \"1 of 2\"","stepMatchArguments":[{"group":{"start":19,"value":"\"1 of 2\"","children":[{"start":20,"value":"1 of 2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":158,"gherkinStepLine":99,"keywordType":"Action","textWithKeyword":"Quando vou à última página","stepMatchArguments":[]},{"pwStepLine":159,"gherkinStepLine":100,"keywordType":"Outcome","textWithKeyword":"Então o paginador mostra \"2 of 2\"","stepMatchArguments":[{"group":{"start":19,"value":"\"2 of 2\"","children":[{"start":20,"value":"2 of 2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":160,"gherkinStepLine":101,"keywordType":"Action","textWithKeyword":"Quando vou à primeira página","stepMatchArguments":[]},{"pwStepLine":161,"gherkinStepLine":102,"keywordType":"Outcome","textWithKeyword":"Então o paginador mostra \"1 of 2\"","stepMatchArguments":[{"group":{"start":19,"value":"\"1 of 2\"","children":[{"start":20,"value":"1 of 2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":162,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"Quando altero o page size para 20","stepMatchArguments":[{"group":{"start":24,"value":"20"},"parameterTypeName":"int"}]},{"pwStepLine":163,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Então a tabela contém 11 registros","stepMatchArguments":[{"group":{"start":16,"value":"11"},"parameterTypeName":"int"}]},{"pwStepLine":164,"gherkinStepLine":105,"keywordType":"Outcome","textWithKeyword":"E o paginador mostra \"1 of 1\"","stepMatchArguments":[{"group":{"start":19,"value":"\"1 of 1\"","children":[{"start":20,"value":"1 of 1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":165,"gherkinStepLine":106,"keywordType":"Outcome","textWithKeyword":"E os botões \"First, Previous, Next, Last\" estão desabilitados","stepMatchArguments":[{"group":{"start":10,"value":"\"First, Previous, Next, Last\"","children":[{"start":11,"value":"First, Previous, Next, Last","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end

// Source hash: 7724fc49