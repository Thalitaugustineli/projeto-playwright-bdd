# language: pt

Funcionalidade: Navegação em links válidos e quebrados

  Contexto:
    Dado que acesso a página Broken Links - Images

  Cenário: Navegar pelo link válido
    Quando clico no link válido
    Então a página inicial do DemoQA é apresentada

  Cenário: Navegar pelo link quebrado
    Quando clico no link quebrado
    Então a página de destino responde com HTTP 500
    E a página informa que retornou o status 500
