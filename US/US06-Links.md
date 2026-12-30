# US06 — Links

## 1. História de Usuário

**Como** usuário do DemoQA,

**Quero** interagir com os links disponíveis na página Links,

**Para** validar os diferentes comportamentos de navegação e os retornos das chamadas de API.

## 2. Contexto / Descrição

A página Links do DemoQA disponibiliza diferentes tipos de links, divididos em duas seções:

- **Following links will open new tab:** links que direcionam o usuário para uma nova aba do navegador.
- **Following links will send an api call:** links que realizam chamadas de API e apresentam o código HTTP e a descrição do status retornado.

O sistema deve executar o comportamento correspondente a cada link selecionado.

## 3. Regras de Negócio

- RN01 — Os links da seção de abertura devem direcionar o usuário para a página Home em uma nova aba.
- RN02 — O link Dynamic Link deve manter o comportamento de abertura da página Home em uma nova aba.
- RN03 — Os links da seção de API devem executar suas respectivas chamadas e apresentar o código HTTP e o texto de status retornados.
- RN04 — Cada chamada de API deve apresentar o retorno correspondente à sua resposta HTTP.

## 4. Critérios de Aceite

**CA01 — Abertura do link Home**

- Dado que acesso a página Links;
- Quando clico no link "Home";
- Então o sistema deve abrir uma nova aba direcionando para a página Home do DemoQA.

**CA02 — Abertura do link Dynamic Link**

- Dado que acesso a página Links;
- Quando clico no link "Dynamic Link";
- Então o sistema deve abrir uma nova aba direcionando para a página Home do DemoQA.

**CA03 — Retorno das chamadas de API**

- Dado que acesso a página Links;
- Quando clico em qualquer um dos links disponíveis na seção de chamadas de API;
- Então o sistema deve apresentar o código HTTP e o texto de status correspondentes à resposta recebida.

## 5. Resultado Esperado

| Link | Código HTTP | Texto de status |
|---|---:|---|
| Created | 201 | Created |
| No Content | 204 | No Content |
| Moved | 301 | Moved |
| Bad Request | 400 | Bad Request |
| Unauthorized | 401 | Unauthorized |
| Forbidden | 403 | Forbidden |
| Not Found | 404 | Not Found |

## 6. Fluxo da Funcionalidade

1. O usuário acessa a página Links do DemoQA.
2. O sistema apresenta as duas seções de links disponíveis.
3. O usuário seleciona um link.
4. O sistema executa a ação correspondente ao link selecionado.
5. O sistema abre uma nova aba ou apresenta o retorno da chamada de API, conforme o comportamento esperado.

## 7. Fora do Escopo

- Validação de outros tipos de interação não disponibilizados na página.
- Alterações no comportamento original dos links.

## 8. Evidências / Referências

- Página: https://demoqa.com/links