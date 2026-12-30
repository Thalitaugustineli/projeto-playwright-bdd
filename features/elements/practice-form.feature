# language: pt

Funcionalidade: Validar preenchimento do formulário Practice Form
  Como usuário do DemoQA
  Quero preencher e enviar o formulário
  Para visualizar os dados informados no modal

  Contexto:
    Dado que acesso a página Practice Form

  Cenário: Enviar formulário com todos os dados válidos
    Quando informo nome "Ana", sobrenome "Silva", e-mail "ana.silva@example.com", gênero "Male" e celular "1234567890"
    E informo endereço "Rua das Flores"
    E aciono o botão Submit
    Então o modal de confirmação é apresentado
    E são exibidos nome "Ana", sobrenome "Silva", e-mail "ana.silva@example.com", gênero "Male" e celular "1234567890"
    E é exibido o endereço "Rua das Flores"

  Cenário: Impedir envio quando os campos obrigatórios estão vazios
    Quando não informo os campos obrigatórios
    E aciono o botão Submit
    Então o modal de confirmação não é apresentado

  Cenário: Impedir envio quando o e-mail possui formato inválido
    Quando informo nome "Ana", sobrenome "Silva", e-mail "email-invalido", gênero "Female" e celular "1234567890"
    E aciono o botão Submit
    Então o modal de confirmação não é apresentado

  Cenário: Permitir envio quando o e-mail está vazio
    Quando informo nome "Ana", sobrenome "Silva", e-mail "", gênero "Other" e celular "1234567890"
    E aciono o botão Submit
    Então o modal de confirmação é apresentado

  Cenário: Impedir envio quando o celular possui menos de 10 dígitos
    Quando informo nome "Ana", sobrenome "Silva", e-mail "ana.silva@example.com", gênero "Male" e celular "123"
    E aciono o botão Submit
    Então o modal de confirmação não é apresentado

  Cenário: Permitir envio quando o celular possui mais de 10 dígitos
    Quando informo nome "Ana", sobrenome "Silva", e-mail "ana.silva@example.com", gênero "Male" e celular "12345678901"
    E aciono o botão Submit
    Então o modal de confirmação é apresentado

  Cenário: Enviar formulário mantendo campos opcionais vazios
    Quando informo nome "Ana", sobrenome "Silva", e-mail "ana.silva@example.com", gênero "Male" e celular "1234567890"
    E aciono o botão Submit
    Então o modal de confirmação é apresentado
    E os campos opcionais são exibidos vazios
