import { Page, expect } from '@playwright/test';

export class DynamicPropertiesPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/dynamic-properties');
  }

  async validarBotaoDesabilitado(nome: string) {
    await expect(this.getBotao(nome)).toBeDisabled();
  }

  async aguardarHabilitacao(nome: string) {
    await expect(this.getBotao(nome)).toBeEnabled({ timeout: 10_000 });
  }

  async validarCorOriginal() {
    await expect(this.getBotao('Color Change')).not.toHaveCSS(
      'color',
      'rgb(220, 53, 69)',
      { timeout: 2_000 }
    );
  }

  async aguardarCorVermelha() {
    await expect(this.getBotao('Color Change')).toHaveCSS(
      'color',
      'rgb(220, 53, 69)',
      { timeout: 10_000 }
    );
  }

  async validarBotaoOculto(nome: string) {
    await expect(this.getBotao(nome)).toBeHidden();
  }

  async aguardarVisibilidade(nome: string) {
    await expect(this.getBotao(nome)).toBeVisible({ timeout: 10_000 });
  }

  private getBotao(nome: string) {
    return this.page.getByRole('button', { name: nome, exact: true });
  }
}
