import { Page, expect } from '@playwright/test';

export interface WebTableRecord {
  firstName: string;
  lastName: string;
  age: string;
  email: string;
  salary: string;
  department: string;
}

export class WebTablesPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/webtables');
  }

  async abrirFormularioCadastro() {
    await this.page.getByRole('button', { name: 'Add', exact: true }).click();
  }

  async preencherFormulario(registro: WebTableRecord, campoIgnorado?: string) {
    const campos: Array<[string, string]> = [
      ['First Name', registro.firstName],
      ['Last Name', registro.lastName],
      ['Email', registro.email],
      ['Age', registro.age],
      ['Salary', registro.salary],
      ['Department', registro.department],
    ];

    if (campoIgnorado !== undefined && !campos.some(([nome]) => nome === campoIgnorado)) {
      throw new Error(`Campo de formulário desconhecido: ${campoIgnorado}`);
    }

    for (const [nome, valor] of campos) {
      if (nome !== campoIgnorado) {
        await this.getCampoFormulario(nome).fill(valor);
      }
    }
  }

  async preencherCampo(nome: string, valor: string) {
    await this.getCampoFormulario(nome).fill(valor);
  }

  async enviarCadastro() {
    await this.page
      .getByRole('dialog')
      .getByRole('button', { name: 'Submit', exact: true })
      .click();
  }

  async adicionarRegistro(registro: WebTableRecord) {
    await this.abrirFormularioCadastro();
    await this.preencherFormulario(registro);
    await this.enviarCadastro();
  }

  async adicionarRegistros(registros: WebTableRecord[]) {
    for (const registro of registros) {
      await this.adicionarRegistro(registro);
    }
  }

  async pesquisar(texto: string) {
    await this.page.getByRole('textbox', { name: 'Type to search', exact: true }).fill(texto);
  }

  async editarRegistro(primeiroNome: string) {
    await this.obterLinha(primeiroNome).getByTitle('Edit').click();
  }

  async excluirRegistro(primeiroNome: string) {
    await this.obterLinha(primeiroNome).getByTitle('Delete').click();
  }

  async validarFormularioAberto() {
    await expect(this.page.getByRole('dialog')).toBeVisible();
  }

  async validarFormularioFechado() {
    await expect(this.page.getByRole('dialog')).toBeHidden();
  }

  async validarFormularioComDados(registro: WebTableRecord) {
    for (const [nome, valor] of this.obterCampos(registro)) {
      await expect(this.getCampoFormulario(nome)).toHaveValue(valor);
    }
  }

  async validarRegistro(registro: WebTableRecord) {
    const linha = this.obterLinha(registro.firstName);

    await expect(linha).toHaveCount(1);

    for (const [nome, valor] of this.obterCampos(registro)) {
      await expect(linha.getByRole('cell', { name: valor, exact: true })).toBeVisible();
    }
  }

  async validarRegistroVisivel(primeiroNome: string) {
    await expect(this.obterLinha(primeiroNome)).toHaveCount(1);
  }

  async validarRegistroAusente(primeiroNome: string) {
    await expect(this.obterLinha(primeiroNome)).toHaveCount(0);
  }

  async validarQuantidadeRegistros(quantidade: number) {
    await expect(this.page.getByRole('table').locator('tbody tr')).toHaveCount(quantidade);
  }

  async validarPaginador(texto: string) {
    await expect(this.page.getByText(texto, { exact: true })).toBeVisible();
  }

  async validarEstadoBotoesPaginacao(nomes: string[], habilitado: boolean) {
    for (const nome of nomes) {
      const botao = this.page.getByRole('button', { name: nome, exact: true });

      if (habilitado) {
        await expect(botao).toBeEnabled();
      } else {
        await expect(botao).toBeDisabled();
      }
    }
  }

  async navegarPaginacao(nome: 'First' | 'Previous' | 'Next' | 'Last') {
    await this.page.getByRole('button', { name: nome, exact: true }).click();
  }

  async alterarPageSize(tamanho: number) {
    await this.page.getByRole('combobox').selectOption(String(tamanho));
  }

  private getCampoFormulario(nome: string) {
    const dialogo = this.page.getByRole('dialog');

    switch (nome) {
      case 'First Name':
      case 'Last Name':
      case 'Age':
      case 'Salary':
      case 'Department':
        return dialogo.getByRole('textbox', { name: nome, exact: true });
      case 'Email':
        return dialogo.getByPlaceholder('name@example.com', { exact: true });
      default:
        throw new Error(`Campo de formulário desconhecido: ${nome}`);
    }
  }

  private obterLinha(primeiroNome: string) {
    return this.page.getByRole('table').getByRole('row').filter({
      has: this.page.getByRole('cell', { name: primeiroNome, exact: true }),
    });
  }

  private obterCampos(registro: WebTableRecord): Array<[string, string]> {
    return [
      ['First Name', registro.firstName],
      ['Last Name', registro.lastName],
      ['Email', registro.email],
      ['Age', registro.age],
      ['Salary', registro.salary],
      ['Department', registro.department],
    ];
  }
}
