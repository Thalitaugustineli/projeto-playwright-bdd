import { Page, expect } from '@playwright/test';

export class ButtonsPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/buttons');
  }

  async duploClique(nome: string) {
    await this.getBotao(nome).dblclick();
  }

  async cliqueDireito(nome: string) {
    await this.getBotao(nome).click({ button: 'right' });
  }

  async cliqueSimples(nome: string) {
    await this.getBotao(nome).click();
  }

  async validarMensagem(texto: string) {
    await expect(this.page.getByText(texto, { exact: true })).toBeVisible();
  }

  async validarMensagemAusente(texto: string) {
    await expect(this.page.getByText(texto, { exact: true })).toHaveCount(0);
  }

  async validarMensagensDasTresInteracoes() {
    await this.validarMensagem('You have done a double click');
    await this.validarMensagem('You have done a right click');
    await this.validarMensagem('You have done a dynamic click');
  }

  private getBotao(nome: string) {
    return this.page.getByRole('button', { name: nome, exact: true });
  }
}
