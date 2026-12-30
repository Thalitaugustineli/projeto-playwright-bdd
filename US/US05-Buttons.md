# US05 — Buttons

## 1. História de Usuário

**Como** usuário do DemoQA,

**Quero** interagir com os botões disponíveis na página Buttons,

**Para** validar e visualizar os diferentes comportamentos de interação dos botões.

## 2. Contexto / Descrição

A página Buttons do DemoQA disponibiliza três botões com diferentes tipos de interação: duplo clique, clique com o botão direito do mouse e clique simples.

O sistema deve reconhecer cada tipo de interação e apresentar uma mensagem correspondente à ação realizada.

## 3. Regras de Negócio

- RN01 — Os três botões devem estar disponíveis para interação.
- RN02 — O botão Double Click Me deve reconhecer somente a interação de duplo clique.
- RN03 — O botão Right Click Me deve reconhecer a interação com o botão direito do mouse.
- RN04 — O botão Click Me deve reconhecer a interação de clique simples.
- RN05 — Cada interação deve apresentar sua respectiva mensagem de confirmação.

## 4. Critérios de Aceite

**CA01 — Funcionalidade do Double Click Me**
- Dado que acesso a página Buttons;
- Quando realizo um duplo clique no botão "Double Click Me";
- Então o sistema deve apresentar a mensagem "You have done a double click".

**CA02 — Funcionalidade do Right Click Me**
- Dado que acesso a página Buttons;
- Quando realizo um clique com o botão direito do mouse no botão "Right Click Me";
- Então o sistema deve apresentar a mensagem "You have done a right click".

**CA03 — Funcionalidade do Click Me**
- Dado que acesso a página Buttons;
- Quando realizo um clique simples no botão "Click Me";
- Então o sistema deve apresentar a mensagem "You have done a dynamic click".

## 5. Resultado Esperado

| Botão | Tipo de interação | Retorno esperado |
|---|---|---|
| Double Click Me | Duplo clique | You have done a double click |
| Right Click Me | Clique com botão direito | You have done a right click |
| Click Me | Clique simples | You have done a dynamic click |

## 6. Fluxo da Funcionalidade

1. O usuário acessa a página Buttons do DemoQA.
2. O sistema apresenta os três botões disponíveis.
3. O usuário realiza a interação desejada em cada botão.
4. O sistema identifica o tipo de interação realizada.
5. O sistema apresenta a mensagem correspondente à ação.

## 7. Fora do Escopo

- Validação de outros tipos de interação não disponibilizados na página.
- Alterações no comportamento original dos botões.

## 8. Evidências / Referências

- Página: https://demoqa.com/buttons