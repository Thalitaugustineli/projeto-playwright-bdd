# language: pt

Funcionalidade: Seleção de opções no formulário Radio Button

  Cenário: Selecionar Yes e apresentar o resultado correspondente
    Dado que acesso a página Radio Button
    Quando seleciono a opção de rádio "Yes"
    Então "Yes" fica selecionado
    E "Impressive" fica desmarcado
    E o resultado exibido é "You have selected Yes"

  Cenário: Selecionar Impressive e apresentar o resultado correspondente
    Dado que acesso a página Radio Button
    Quando seleciono a opção de rádio "Impressive"
    Então "Impressive" fica selecionado
    E "Yes" fica desmarcado
    E o resultado exibido é "You have selected Impressive"

  Cenário: Atualizar a seleção ao alternar entre opções habilitadas
    Dado que acesso a página Radio Button
    Quando seleciono a opção de rádio "Yes"
    E seleciono a opção de rádio "Impressive"
    Então somente "Impressive" fica selecionado
    E o resultado exibido é "You have selected Impressive"
    Quando seleciono a opção de rádio "Yes"
    Então somente "Yes" fica selecionado
    E o resultado exibido é "You have selected Yes"

  Cenário: Manter No desabilitada sem alterar a seleção atual
    Dado que acesso a página Radio Button
    E seleciono a opção de rádio "Impressive"
    Então "No" está desabilitada e desmarcada
    E "Impressive" continua selecionado
    E o resultado exibido é "You have selected Impressive"

  Cenário: Não exibir resultado antes de selecionar uma opção
    Dado que acesso a página Radio Button
    Então nenhuma opção está selecionada
    E nenhum resultado é exibido
