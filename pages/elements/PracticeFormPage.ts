import { Page, expect } from '@playwright/test';

export class PracticeFormPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/automation-practice-form');
  }

  async preencherDadosObrigatorios(
    nome: string,
    sobrenome: string,
    email: string,
    genero: 'Male' | 'Female' | 'Other',
    celular: string
  ) {
    await this.page.getByRole('textbox', { name: 'First Name' }).fill(nome);
    await this.page.getByRole('textbox', { name: 'Last Name' }).fill(sobrenome);
    await this.page.getByRole('textbox', { name: 'name@example.com' }).fill(email);
    await this.page.getByRole('radio', { name: genero, exact: true }).check();
    await this.page.getByRole('textbox', { name: 'Mobile Number' }).fill(celular);
  }

  async preencherEndereco(endereco: string) {
    await this.page.getByRole('textbox', { name: 'Current Address' }).fill(endereco);
  }

  async selecionarGenero(genero: 'Male' | 'Female' | 'Other') {
    await this.page.getByRole('radio', { name: genero, exact: true }).check();
  }

  async enviarFormulario() {
    await this.page.getByRole('button', { name: 'Submit', exact: true }).click();
  }

  async validarModalApresentado() {
    await expect(
      this.page.getByRole('dialog', {
        name: 'Thanks for submitting the form',
      })
    ).toBeVisible();
  }

  async validarModalComDados(
    nome: string,
    sobrenome: string,
    email: string,
    genero: 'Male' | 'Female' | 'Other',
    celular: string
  ) {
    const modal = this.page.getByRole('dialog', {
      name: 'Thanks for submitting the form',
    });

    await expect(modal).toBeVisible();
    await expect(modal).toContainText(`${nome} ${sobrenome}`);
    await expect(modal).toContainText(email);
    await expect(modal).toContainText(genero);
    await expect(modal).toContainText(celular);
  }

  async validarModalComEndereco(endereco: string) {
    const modal = this.page.getByRole('dialog', {
      name: 'Thanks for submitting the form',
    });

    await expect(modal).toBeVisible();
    await expect(modal).toContainText(endereco);
  }

  async validarModalAusente() {
    await expect(
      this.page.getByRole('dialog', {
        name: 'Thanks for submitting the form',
      })
    ).toBeHidden();
  }

  async validarCamposOpcionaisVazios() {
    const modal = this.page.getByRole('dialog', {
      name: 'Thanks for submitting the form',
    });

    await expect(modal).toBeVisible();

    const linhas = modal.locator('tbody tr');
    await expect(linhas.filter({ hasText: 'Subjects' }).locator('td').nth(1)).toBeEmpty();
    await expect(linhas.filter({ hasText: 'Hobbies' }).locator('td').nth(1)).toBeEmpty();
    await expect(linhas.filter({ hasText: 'Picture' }).locator('td').nth(1)).toBeEmpty();
    await expect(linhas.filter({ hasText: 'Address' }).locator('td').nth(1)).toBeEmpty();
    await expect(linhas.filter({ hasText: 'State and City' }).locator('td').nth(1)).toBeEmpty();
  }
}
