// Generated from: features\elements\upload-download.feature
import { test } from "playwright-bdd";

test.describe('Upload e download de arquivos', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a página Upload and Download', null, { page }); 
  });
  
  test('Realizar download de arquivo JPEG', async ({ When, Then, page }) => { 
    await When('clico no botão "Download"', null, { page }); 
    await Then('o download do arquivo JPEG é concluído no diretório configurado', null, { page }); 
  });

  test('Selecionar arquivo para upload', async ({ When, Then, page }) => { 
    await When('seleciono o arquivo "sampleFile (1).jpeg" para upload', null, { page }); 
    await Then('o caminho exibido pelo navegador apresenta "sampleFile (1).jpeg"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\elements\\upload-download.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Upload and Download","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando clico no botão \"Download\"","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então o download do arquivo JPEG é concluído no diretório configurado","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Dado que acesso a página Upload and Download","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"Quando seleciono o arquivo \"sampleFile (1).jpeg\" para upload","stepMatchArguments":[{"group":{"start":20,"value":"\"sampleFile (1).jpeg\"","children":[{"start":21,"value":"sampleFile (1).jpeg","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então o caminho exibido pelo navegador apresenta \"sampleFile (1).jpeg\"","stepMatchArguments":[{"group":{"start":43,"value":"\"sampleFile (1).jpeg\"","children":[{"start":44,"value":"sampleFile (1).jpeg","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end

// Source hash: 306a07b0