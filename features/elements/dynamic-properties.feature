# language: pt

Funcionalidade: Alterações dinâmicas de propriedades

  Contexto:
    Dado que acesso a página Dynamic Properties

  Cenário: Habilitar o botão após cinco segundos
    Então o botão "Will enable 5 seconds" está inicialmente desabilitado
    Quando aguardo cinco segundos
    Então o botão "Will enable 5 seconds" fica habilitado

  Cenário: Alterar a cor do texto após cinco segundos
    Então o botão "Color Change" possui sua cor original
    Quando aguardo cinco segundos
    Então o texto do botão "Color Change" fica vermelho

  Cenário: Exibir o botão após cinco segundos
    Então o botão "Visible After 5 Seconds" está inicialmente oculto
    Quando aguardo cinco segundos
    Então o botão "Visible After 5 Seconds" fica visível
