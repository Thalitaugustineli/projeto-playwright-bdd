
import { Page, expect } from '@playwright/test';

export class TextBoxPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/text-box');
  }

  async preencherNome(nome: string) {
    await this.page.locator('#userName').fill(nome);
  }

  async preencherEmail(email: string) {
    await this.page.locator('#userEmail').fill(email);
  }

  async preencherEnderecoAtual(endereco: string) {
    await this.page.locator('#currentAddress').fill(endereco);
  }

  async preencherEnderecoPermanente(endereco: string) {
    await this.page.locator('#permanentAddress').fill(endereco);
  }

  async enviarFormulario() {
    await this.page.locator('#submit').click();
  }

  async validarDados(nome: string, email: string, atual: string, permanente: string) {
    const resultado = this.page.locator('#output');

    await expect(resultado).toContainText(nome);
    await expect(resultado).toContainText(email);
    await expect(resultado).toContainText(atual);
    await expect(resultado).toContainText(permanente);
  }

  async validarSomenteNome(nome: string) {
    const resultado = this.page.locator('#output');

    await expect(resultado).toContainText(nome);
    await expect(resultado.locator('p')).toHaveCount(1);
  }

  async validarSemResultado() {
    await expect(this.page.locator('#output')).toBeHidden();
  }
}
