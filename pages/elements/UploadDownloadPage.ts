import { existsSync, mkdirSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { Page, expect } from '@playwright/test';

export class UploadDownloadPage {
  constructor(private readonly page: Page) {}

  async acessarPagina() {
    await this.page.goto('/upload-download');
  }

  async baixarArquivo() {
    const diretorio = path.resolve(process.cwd(), 'arquivos', 'download');
    const destino = path.join(diretorio, 'sampleFile.jpeg');

    mkdirSync(diretorio, { recursive: true });

    if (existsSync(destino)) {
      unlinkSync(destino);
    }

    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByRole('button', { name: 'Download', exact: true }).click();

    const download = await downloadPromise;
    await download.saveAs(destino);

    await expect(download.suggestedFilename()).toMatch(/\.jpeg$/i);
  }

  async enviarArquivo(nomeArquivo = 'sampleFile (1).jpeg') {
    const arquivo = path.resolve(
      process.cwd(),
      'arquivos',
      'upload',
      nomeArquivo
    );

    await this.page.locator('#uploadFile').setInputFiles(arquivo);
  }

  async validarDownload() {
    const destino = path.resolve(
      process.cwd(),
      'arquivos',
      'download',
      'sampleFile.jpeg'
    );

    await expect(existsSync(destino)).toBe(true);
  }

  async validarUpload(nomeArquivo: string) {
    await expect(this.page.locator('#uploadedFilePath')).toContainText(nomeArquivo);
  }
}
