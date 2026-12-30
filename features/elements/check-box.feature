# language: pt

Funcionalidade: Navegação e seleção hierárquica na árvore Check Box

  Cenário: Expandir e recolher as ramificações da árvore
    Dado que acesso a página Check Box
    Quando expando o grupo "Home"
    Então o item "Desktop" está visível
    E o item "Documents" está visível
    E o item "Downloads" está visível
    Quando expando o grupo "Desktop"
    Então o item "Notes" está visível
    E o item "Commands" está visível
    Quando expando o grupo "Documents"
    Então o item "WorkSpace" está visível
    E o item "Office" está visível
    Quando expando o grupo "WorkSpace"
    Então o item "React" está visível
    E o item "Angular" está visível
    E o item "Veu" está visível
    Quando expando o grupo "Office"
    Então o item "Public" está visível
    E o item "Private" está visível
    E o item "Classified" está visível
    E o item "General" está visível
    Quando expando o grupo "Downloads"
    Então o item "Word File.doc" está visível
    E o item "Excel File.doc" está visível
    Quando recolho o grupo "Home"
    Então todos os descendentes de Home ficam ocultos

  Cenário: Selecionar múltiplos itens individualmente
    Dado que acesso a página Check Box
    Quando expando toda a árvore
    Quando seleciono os itens "Notes, Commands"
    Então os checkboxes "Notes, Commands, Desktop" ficam selecionados
    E o checkbox "Home" fica intermediário
    E a saída contém exatamente "notes, commands, desktop"

  Cenário: Selecionar um grupo e seus descendentes
    Dado que acesso a página Check Box
    Quando expando toda a árvore
    Quando seleciono "Documents"
    Então os checkboxes "Documents, WorkSpace, React, Angular, Veu, Office, Public, Private, Classified, General" ficam selecionados
    E o checkbox "Home" fica intermediário
    E a saída contém exatamente "documents, workspace, office, react, angular, veu, public, private, classified, general"

  Cenário: Selecionar todos os itens pelo grupo raiz
    Dado que acesso a página Check Box
    Quando expando toda a árvore
    Quando seleciono "Home"
    Então todos os checkboxes ficam selecionados
    E a saída contém exatamente "home, desktop, notes, commands, documents, workspace, react, angular, veu, office, public, private, classified, general, downloads, wordFile, excelFile"

  Cenário: Desmarcar um filho atualiza os estados dos pais
    Dado que acesso a página Check Box
    Quando expando toda a árvore
    Quando seleciono "Home"
    E desmarco "Private"
    Então os checkboxes "Home, Documents, Office" ficam intermediários
    E o checkbox "Private" fica desmarcado
    E a saída contém exatamente "desktop, notes, commands, workspace, react, angular, veu, public, classified, general, downloads, wordFile, excelFile"

  Cenário: Desmarcar um grupo remove seus descendentes
    Dado que acesso a página Check Box
    Quando expando toda a árvore
    Quando seleciono "Office"
    E desmarco "Office"
    Então os checkboxes "Office, Public, Private, Classified, General" ficam desmarcados
    E a saída não contém itens selecionados

  Cenário: Recolher um grupo preserva a seleção
    Dado que acesso a página Check Box
    Quando expando o grupo "Home"
    E expando o grupo "Desktop"
    E seleciono "Notes"
    E recolho o grupo "Home"
    Então todos os descendentes de Home ficam ocultos
    E a saída contém exatamente "notes"
    Quando expando o grupo "Home"
    Então o checkbox "Notes" fica selecionado

  Cenário: Não apresentar resultados sem seleções
    Dado que acesso a página Check Box
    Então a saída não contém itens selecionados
