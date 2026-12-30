import { Page, expect } from '@playwright/test';

export class BrokenLinksPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/broken');
  }

  async navegarLinkValido() {
    await this.page
      .getByRole('link', { name: 'Click Here for Valid Link', exact: true })
      .click();
  }

  async navegarLinkQuebrado() {
    const responsePromise = this.page.waitForResponse(
      (response) => response.url().includes('/status_codes/500')
    );

    await this.page
      .getByRole('link', { name: 'Click Here for Broken Link', exact: true })
      .click();

    return responsePromise;
  }

  async validarHome() {
    await expect(this.page).toHaveURL(/https?:\/\/demoqa\.com\/(?:$|#)/);
  }

  async validarStatus500(status: number) {
    expect(status).toBe(500);
  }

  async validarUrl500() {
    await expect(this.page).toHaveURL(/\/status_codes\/500$/);
  }

  async validarMensagem500() {
    await expect(
      this.page.getByText(/This page returned a 500 status code/i)
    ).toBeVisible();
  }
}
