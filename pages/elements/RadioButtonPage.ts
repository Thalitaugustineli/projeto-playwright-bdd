import { Page, expect } from '@playwright/test';

const radioOptions = ['Yes', 'Impressive', 'No'];

export class RadioButtonPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/radio-button');
  }

  async selecionarOpcao(nome: string) {
    await this.getRadio(nome).check();
  }

  async validarOpcaoSelecionada(nome: string) {
    await expect(this.getRadio(nome)).toBeChecked();
  }

  async validarOpcaoDesmarcada(nome: string) {
    await expect(this.getRadio(nome)).not.toBeChecked();
  }

  async validarSomenteOpcaoSelecionada(nome: string) {
    for (const opcao of radioOptions) {
      if (opcao === nome) {
        await this.validarOpcaoSelecionada(opcao);
      } else {
        await this.validarOpcaoDesmarcada(opcao);
      }
    }
  }

  async validarNoDesabilitado() {
    const radioNo = this.getRadio('No');

    await expect(radioNo).toBeDisabled();
    await expect(radioNo).not.toBeChecked();
  }

  async validarResultado(texto: string) {
    await expect(this.page.getByText(texto, { exact: true })).toBeVisible();
  }

  async validarNenhumaOpcaoSelecionada() {
    for (const opcao of radioOptions) {
      await this.validarOpcaoDesmarcada(opcao);
    }
  }

  async validarSemResultado() {
    await expect(this.page.getByText(/^You have selected /)).toHaveCount(0);
  }

  private getRadio(nome: string) {
    return this.page.getByRole('radio', { name: nome, exact: true });
  }
}
