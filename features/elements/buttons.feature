# language: pt

Funcionalidade: Interação com os botões da página Buttons

  Contexto:
    Dado que acesso a página Buttons

  Cenário: Reconhecer duplo clique no botão Double Click Me
    Quando realizo um duplo clique no botão "Double Click Me"
    Então a mensagem "You have done a double click" é apresentada

  Cenário: Reconhecer clique direito no botão Right Click Me
    Quando realizo um clique com o botão direito no botão "Right Click Me"
    Então a mensagem "You have done a right click" é apresentada

  Cenário: Reconhecer clique simples no botão Click Me
    Quando realizo um clique simples no botão "Click Me"
    Então a mensagem "You have done a dynamic click" é apresentada

  Cenário: Não reconhecer clique simples como duplo clique
    Quando realizo um clique simples no botão "Double Click Me"
    Então a mensagem "You have done a double click" não é apresentada

  Cenário: Não reconhecer clique direito como duplo clique
    Quando realizo um clique com o botão direito no botão "Double Click Me"
    Então a mensagem "You have done a double click" não é apresentada

  Cenário: Não reconhecer clique simples como clique direito
    Quando realizo um clique simples no botão "Right Click Me"
    Então a mensagem "You have done a right click" não é apresentada

  Cenário: Manter mensagens já apresentadas
    Quando realizo um duplo clique no botão "Double Click Me"
    E realizo um clique com o botão direito no botão "Right Click Me"
    E realizo um clique simples no botão "Click Me"
    Então as mensagens das três interações permanecem apresentadas
