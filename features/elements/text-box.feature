# language: pt

Funcionalidade: Preencher o formulário Text Box
  Como usuário do DemoQA
  Quero preencher e enviar o formulário Text Box
  Para visualizar os dados informados

  Cenário: Apresentar todos os dados após um envio válido
    Dado que acesso a página Text Box
    Quando preencho o formulário com nome "QA Demo", e-mail "qa.demo@example.com", endereço atual "123 Test Street" e endereço permanente "456 Sample Avenue"
    E envio o formulário
    Então são apresentados o nome "QA Demo", o e-mail "qa.demo@example.com", o endereço atual "123 Test Street" e o endereço permanente "456 Sample Avenue"

  Cenário: Impedir a apresentação dos dados quando o e-mail é inválido
    Dado que acesso a página Text Box
    Quando preencho o formulário com nome "QA Demo", e-mail "email-invalido", endereço atual "123 Test Street" e endereço permanente "456 Sample Avenue"
    E tento enviar o formulário
    Então nenhum resultado é apresentado

  Cenário: Apresentar somente os campos preenchidos
    Dado que acesso a página Text Box
    Quando preencho somente o nome "QA Parcial"
    E envio o formulário
    Então somente o nome "QA Parcial" é apresentado

  Cenário: Não apresentar resultado ao enviar o formulário vazio
    Dado que acesso a página Text Box
    Quando envio o formulário sem preencher nenhum campo
    Então nenhum resultado é apresentado