# language: pt

Funcionalidade: Interação com os links da página Links

  Contexto:
    Dado que acesso a página Links

  Cenário: Abrir a página Home em nova aba
    Quando clico no link "Home"
    Então uma nova aba é aberta
    E a nova aba apresenta a página inicial do DemoQA

  Cenário: Abrir o link dinâmico em nova aba
    Quando clico no link dinâmico da seção de abertura
    Então uma nova aba é aberta
    E a nova aba apresenta a página inicial do DemoQA

  Esquema do Cenário: Apresentar o retorno das chamadas de API
    Quando clico no link de API "<nome>"
    Então o resultado apresenta o código "<codigo>"
    E o resultado apresenta o texto "<status>"

    Exemplos:
      | nome         | codigo | status            |
      | Created      | 201    | Created           |
      | No Content   | 204    | No Content        |
      | Moved        | 301    | Moved Permanently |
      | Bad Request  | 400    | Bad Request       |
      | Unauthorized | 401    | Unauthorized      |
      | Forbidden    | 403    | Forbidden         |
      | Not Found    | 404    | Not Found         |
