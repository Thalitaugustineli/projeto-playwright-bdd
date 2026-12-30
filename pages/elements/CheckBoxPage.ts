import { Page, expect } from '@playwright/test';

const descendantsOfHome = [
  'Desktop',
  'Notes',
  'Commands',
  'Documents',
  'WorkSpace',
  'React',
  'Angular',
  'Veu',
  'Office',
  'Public',
  'Private',
  'Classified',
  'General',
  'Downloads',
  'Word File.doc',
  'Excel File.doc',
];

export class CheckBoxPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/checkbox');
  }

  async expandirGrupo(nome: string) {
    await this.getTreeItem(nome).locator('.rc-tree-switcher').click();
  }

  async recolherGrupo(nome: string) {
    await this.getTreeItem(nome).locator('.rc-tree-switcher').click();
  }

  async expandirTodaArvore() {
    for (const nome of ['Home', 'Desktop', 'Documents', 'WorkSpace', 'Office', 'Downloads']) {
      await this.expandirGrupo(nome);
    }
  }

  async selecionarItens(nomes: string[]) {
    for (const nome of nomes) {
      await this.getCheckbox(nome).check();
    }
  }

  async desmarcarItens(nomes: string[]) {
    for (const nome of nomes) {
      await this.getCheckbox(nome).uncheck();
    }
  }

  async validarItemVisivel(nome: string) {
    await expect(this.getTreeItem(nome)).toBeVisible();
  }

  async validarDescendentesDeHomeOcultos() {
    for (const nome of descendantsOfHome) {
      await expect(this.getTreeItem(nome)).toBeHidden();
    }
  }

  async validarCheckboxesSelecionados(nomes: string[]) {
    for (const nome of nomes) {
      await expect(this.getCheckbox(nome)).toBeChecked();
    }
  }

  async validarCheckboxesDesmarcados(nomes: string[]) {
    for (const nome of nomes) {
      await expect(this.getCheckbox(nome)).not.toBeChecked();
    }
  }

  async validarCheckboxIntermediario(nome: string) {
    await this.validarCheckboxesIntermediarios([nome]);
  }

  async validarCheckboxesIntermediarios(nomes: string[]) {
    for (const nome of nomes) {
      await expect(this.getCheckbox(nome)).toBeChecked({ indeterminate: true });
    }
  }

  async validarResultados(nomes: string[]) {
    const resultado = this.page.locator('#result');
    const itensSelecionados = resultado.locator('.text-success');

    await expect(itensSelecionados).toHaveCount(nomes.length);

    for (const nome of nomes) {
      await expect(resultado.getByText(nome, { exact: true })).toBeVisible();
    }
  }

  async validarSemResultados() {
    await expect(this.page.locator('#result .text-success')).toHaveCount(0);
  }

  private getCheckbox(nome: string) {
    return this.page.getByRole('checkbox', { name: `Select ${nome}`, exact: true });
  }

  private getTreeItem(nome: string) {
    return this.page.getByRole('treeitem', { name: `Select ${nome} ${nome}`, exact: true });
  }
}
