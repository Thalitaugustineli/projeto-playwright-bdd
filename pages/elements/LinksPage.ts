import { Page, expect } from '@playwright/test';

export class LinksPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/links');
  }

  async abrirLinkEmNovaAba(nome: 'Home' | 'Dynamic') {
    const link =
      nome === 'Home'
        ? this.page.getByRole('link', { name: 'Home', exact: true })
        : this.page.getByRole('link', { name: /^Home[A-Za-z0-9]+$/ }).first();

    const popupPromise = this.page.waitForEvent('popup');
    await link.click();
    const popup = await popupPromise;
    await popup.waitForLoadState('domcontentloaded');

    await expect(popup).toHaveURL(/https?:\/\/demoqa\.com\/(?:$|#)/);

    await popup.close();
  }

  async clicarLinkApi(nome: string) {
    await this.page.getByRole('link', { name: nome, exact: true }).click();
  }

  async validarCodigoResposta(codigo: string) {
    await expect(this.page.locator('#linkResponse')).toContainText(
      `Link has responded with staus ${codigo}`
    );
  }

  async validarStatusResposta(status: string) {
    await expect(this.page.locator('#linkResponse')).toContainText(`status text ${status}`);
  }
}
