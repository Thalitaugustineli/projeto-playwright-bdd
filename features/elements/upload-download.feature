# language: pt

Funcionalidade: Upload e download de arquivos

  Contexto:
    Dado que acesso a página Upload and Download

  Cenário: Realizar download de arquivo JPEG
    Quando clico no botão "Download"
    Então o download do arquivo JPEG é concluído no diretório configurado

  Cenário: Selecionar arquivo para upload
    Quando seleciono o arquivo "sampleFile (1).jpeg" para upload
    Então o caminho exibido pelo navegador apresenta "sampleFile (1).jpeg"
