# US07 — Broken Links - Images

## 1. História de Usuário

**Como** usuário do DemoQA,

**Quero** interagir com os links válidos e inválidos disponíveis na página Broken Links - Images,

**Para** validar os comportamentos de navegação e identificar links que direcionam para páginas com erro.

## 2. Contexto / Descrição

A página Broken Links - Images do DemoQA disponibiliza links com diferentes comportamentos de navegação:

- **Valid Link:** link válido que direciona para a página inicial do DemoQA.
- **Broken Link:** link que direciona para uma página que apresenta o status HTTP 500 (Internal Server Error).

O sistema deve executar o comportamento correspondente a cada link selecionado.

## 3. Regras de Negócio

- RN01 — O link válido deve direcionar para a página inicial do DemoQA.
- RN02 — O link inválido deve direcionar para uma página que apresenta o status HTTP 500.

## 4. Critérios de Aceite

**CA01 — Navegação pelo link válido**

- Dado que acesso a página Broken Links - Images;
- Quando clico no link "Click Here for Valid Link";
- Então o sistema deve direcionar para a página inicial do DemoQA.

**CA02 — Navegação pelo link inválido**

- Dado que acesso a página Broken Links - Images;
- Quando clico no link "Click Here for Broken Link";
- Então o sistema deve direcionar para a página de destino que apresenta o status HTTP 500.

## 5. Resultado Esperado

| Link | Comportamento esperado |
|---|---|
| Click Here for Valid Link | Direcionar para a página inicial do DemoQA. |
| Click Here for Broken Link | Direcionar para uma página que apresenta erro HTTP 500. |

## 6. Fluxo da Funcionalidade

1. O usuário acessa a página Broken Links - Images.
2. O sistema apresenta os links disponíveis.
3. O usuário seleciona um dos links.
4. O sistema executa a navegação correspondente.
5. O usuário visualiza a página de destino.

## 7. Fora do Escopo

- Validação de outros tipos de interação não disponibilizados na página.
- Alterações no comportamento original dos links.

## 8. Evidências / Referências

- Página: https://demoqa.com/broken