import { createBdd } from 'playwright-bdd';
import { UploadDownloadPage } from '../../pages/elements/UploadDownloadPage';

const { Given, When, Then } = createBdd();

Given('que acesso a página Upload and Download', async ({ page }) => {
  const uploadDownloadPage = new UploadDownloadPage(page);
  await uploadDownloadPage.acessarPagina();
});

When('clico no botão "Download"', async ({ page }) => {
  const uploadDownloadPage = new UploadDownloadPage(page);
  await uploadDownloadPage.baixarArquivo();
});

When(
  'seleciono o arquivo {string} para upload',
  async ({ page }, nomeArquivo: string) => {
    const uploadDownloadPage = new UploadDownloadPage(page);
    await uploadDownloadPage.enviarArquivo(nomeArquivo);
  }
);

Then(
  'o download do arquivo JPEG é concluído no diretório configurado',
  async ({ page }) => {
    const uploadDownloadPage = new UploadDownloadPage(page);
    await uploadDownloadPage.validarDownload();
  }
);

Then(
  'o caminho exibido pelo navegador apresenta {string}',
  async ({ page }, nomeArquivo: string) => {
    const uploadDownloadPage = new UploadDownloadPage(page);
    await uploadDownloadPage.validarUpload(nomeArquivo);
  }
);
