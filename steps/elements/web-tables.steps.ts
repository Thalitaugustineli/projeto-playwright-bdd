import { createBdd } from 'playwright-bdd';
import { WebTableRecord, WebTablesPage } from '../../pages/elements/WebTablesPage';

const { Given, When, Then } = createBdd();

const defaultRecord: WebTableRecord = {
  firstName: 'BDDCreate',
  lastName: 'User',
  age: '32',
  email: 'bddcreate@example.com',
  salary: '54000',
  department: 'QA',
};

function createRecord(primeiroNome: string): WebTableRecord {
  const emailName = primeiroNome.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

  return {
    ...defaultRecord,
    firstName: primeiroNome,
    email: `${emailName}@example.com`,
  };
}

function parseNames(nomes: string) {
  return nomes.split(',').map((nome) => nome.trim());
}

Given('que acesso a página Web Tables', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.acessarPagina();
});

Given('a tabela contém o registro de teste {string}', async ({ page }, primeiroNome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.adicionarRegistro(createRecord(primeiroNome));
});

Given('a tabela contém dois registros de teste para exclusão', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.adicionarRegistros([
    createRecord('DeleteTarget'),
    createRecord('DeleteOther'),
  ]);
});

Given('a tabela contém onze registros de teste', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  const registros = Array.from({ length: 8 }, (_, index) =>
    createRecord(`Page${String(index + 1).padStart(2, '0')}`)
  );

  await webTablesPage.adicionarRegistros(registros);
});

When('abro o formulário de cadastro', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.abrirFormularioCadastro();
});

When('preencho o formulário com dados válidos', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.preencherFormulario(defaultRecord);
});

When('preencho os campos válidos exceto {string}', async ({ page }, campo: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.preencherFormulario(createRecord('RequiredCheck'), campo);
});

When('preencho o campo {string} com {string}', async ({ page }, campo: string, valor: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.preencherCampo(campo, valor);
});

When('preencho os campos com valores acima dos limites', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.preencherFormulario({
    firstName: 'A'.repeat(26),
    lastName: 'B'.repeat(26),
    age: '999',
    email: 'limit.boundary@example.com',
    salary: '12345678901',
    department: 'C'.repeat(26),
  });
});

When('envio o cadastro', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.enviarCadastro();
});

When('pesquiso por {string}', async ({ page }, texto: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.pesquisar(texto);
});

When('edito o registro {string}', async ({ page }, primeiroNome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.editarRegistro(primeiroNome);
});

When('excluo o registro {string}', async ({ page }, primeiroNome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.excluirRegistro(primeiroNome);
});

When('avanço uma página', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.navegarPaginacao('Next');
});

When('volto uma página', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.navegarPaginacao('Previous');
});

When('vou à última página', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.navegarPaginacao('Last');
});

When('vou à primeira página', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.navegarPaginacao('First');
});

When('altero o page size para {int}', async ({ page }, tamanho: number) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.alterarPageSize(tamanho);
});

Then('a tabela contém {int} registros', async ({ page }, quantidade: number) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarQuantidadeRegistros(quantidade);
});

Then('a tabela contém {int} registro', async ({ page }, quantidade: number) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarQuantidadeRegistros(quantidade);
});

Then('o formulário de cadastro é fechado', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarFormularioFechado();
});

Then('o formulário de cadastro permanece aberto', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarFormularioAberto();
});

Then('o registro {string} aparece na tabela', async ({ page }, primeiroNome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarRegistroVisivel(primeiroNome);
});

Then(
  'o registro {string} aparece com todos os dados informados',
  async ({ page }, primeiroNome: string) => {
    const webTablesPage = new WebTablesPage(page);
    await webTablesPage.validarRegistro(createRecord(primeiroNome));
  }
);

Then('o registro com os valores limitados aparece na tabela', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarRegistro({
    firstName: 'A'.repeat(25),
    lastName: 'B'.repeat(25),
    age: '99',
    email: 'limit.boundary@example.com',
    salary: '1234567890',
    department: 'C'.repeat(25),
  });
});

Then('o registro {string} não é cadastrado', async ({ page }, primeiroNome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarRegistroAusente(primeiroNome);
});

Then('nenhuma linha de registro é exibida', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarQuantidadeRegistros(0);
});

Then('o formulário contém os dados atuais do registro {string}', async ({ page }, nome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarFormularioComDados(createRecord(nome));
});

Then('o registro atualizado aparece na tabela', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarRegistro({
    ...createRecord('EditTarget'),
    department: 'Updated QA',
  });
});

Then('o registro {string} não aparece na tabela', async ({ page }, primeiroNome: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarRegistroAusente(primeiroNome);
});

Then('o paginador mostra {string}', async ({ page }, texto: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarPaginador(texto);
});

Then('os botões {string} estão desabilitados', async ({ page }, nomes: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarEstadoBotoesPaginacao(parseNames(nomes), false);
});

Then('os botões {string} estão habilitados', async ({ page }, nomes: string) => {
  const webTablesPage = new WebTablesPage(page);
  await webTablesPage.validarEstadoBotoesPaginacao(parseNames(nomes), true);
});
