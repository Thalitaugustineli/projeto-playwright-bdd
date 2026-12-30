# US08 — Upload and Download

## 1. História de Usuário

**Como** usuário do DemoQA,

**Quero** realizar o upload e download de arquivos no site,

**Para** validar as funcionalidades de envio e recebimento de arquivos pela plataforma.

## 2. Contexto / Descrição

A página Upload and Download disponibiliza duas funcionalidades:

- **Download:** permite baixar um arquivo de imagem no formato JPEG para o computador.
- **Upload:** permite selecionar e enviar um arquivo do computador, apresentando o nome ou caminho do arquivo selecionado na página.

O sistema deve executar corretamente as operações de download e upload.

## 3. Regras de Negócio

- RN01 — A funcionalidade Download deve disponibilizar o arquivo JPEG para download.
- RN02 — O usuário deve conseguir selecionar um arquivo do computador para realizar o Upload.
- RN03 — Após selecionar o arquivo, o sistema deve apresentar o nome ou caminho exibido pelo navegador na página.

## 4. Critérios de Aceite

**CA01 — Validar funcionalidade de Download**

- Dado que acesso a página Upload and Download;
- Quando clico no link "Download";
- Então o sistema deve iniciar o download do arquivo JPEG;
- E o arquivo deve ser salvo no diretório de destino configurado;
- E o arquivo deve estar disponível no diretório após a conclusão do download.

**CA02 — Validar funcionalidade de Upload**

- Dado que acesso a página Upload and Download;
- Quando clico na opção "Choose File";
- E seleciono um arquivo disponível no computador;
- Então o sistema deve apresentar o caminho exibido pelo navegador na página;
- E o nome do arquivo selecionado deve corresponder ao arquivo escolhido.

## 5. Validações e Restrições

**Arquivos utilizados na automação:**

- Diretório de download: `arquivos\download`
- Arquivo para upload: `arquivos\upload\sampleFile (1).jpeg`

**Validações:**

- Verificar se o download foi concluído.
- Verificar se o arquivo baixado possui extensão `.jpeg`.
- Verificar se o arquivo selecionado para upload é apresentado corretamente na página.

## 6. Fluxo da Funcionalidade

1. O usuário acessa a página Upload and Download.
2. O sistema apresenta as funcionalidades disponíveis.
3. O usuário seleciona Download ou Upload.
4. Para Download, o sistema disponibiliza o arquivo para salvar.
5. Para Upload, o usuário seleciona um arquivo do computador.
6. O sistema apresenta o nome ou caminho do arquivo selecionado.

## 7. Fora do Escopo

- Validação de outros tipos de interação não disponibilizados na página.
- Alterações no comportamento original das funcionalidades.

## 8. Evidências / Referências

- Página: https://demoqa.com/upload-download