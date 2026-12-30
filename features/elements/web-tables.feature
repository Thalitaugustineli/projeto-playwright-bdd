# language: pt

Funcionalidade: Gerenciar registros na tabela Web Tables

  Cenário: Exibir os registros iniciais
    Dado que acesso a página Web Tables
    Então a tabela contém 3 registros

  Cenário: Cadastrar registro com dados válidos
    Dado que acesso a página Web Tables
    Quando abro o formulário de cadastro
    E preencho o formulário com dados válidos
    E envio o cadastro
    Então o formulário de cadastro é fechado
    E o registro "BDDCreate" aparece com todos os dados informados

  Esquema do Cenário: Impedir cadastro quando falta um campo obrigatório
    Dado que acesso a página Web Tables
    Quando abro o formulário de cadastro
    E preencho os campos válidos exceto "<campo>"
    E envio o cadastro
    Então o formulário de cadastro permanece aberto
    E o registro "RequiredCheck" não é cadastrado

    Exemplos:
      | campo      |
      | First Name |
      | Last Name  |
      | Email      |
      | Age        |
      | Salary     |
      | Department |

  Cenário: Recusar endereço de e-mail fora do padrão aceito
    Dado que acesso a página Web Tables
    Quando abro o formulário de cadastro
    E preencho o formulário com dados válidos
    E preencho o campo "Email" com "qa+alias@example.com"
    E envio o cadastro
    Então o formulário de cadastro permanece aberto
    E o registro "BDDCreate" não é cadastrado

  Esquema do Cenário: Recusar caracteres não numéricos em Age e Salary
    Dado que acesso a página Web Tables
    Quando abro o formulário de cadastro
    E preencho o formulário com dados válidos
    E preencho o campo "<campo>" com "<valor>"
    E envio o cadastro
    Então o formulário de cadastro permanece aberto
    E o registro "BDDCreate" não é cadastrado

    Exemplos:
      | campo  | valor      |
      | Age    | ab         |
      | Salary | abcdefghij |

  Cenário: Aplicar os limites máximos dos campos
    Dado que acesso a página Web Tables
    Quando abro o formulário de cadastro
    E preencho os campos com valores acima dos limites
    E envio o cadastro
    Então o registro com os valores limitados aparece na tabela

  Cenário: Pesquisar por trecho sem diferenciar maiúsculas e minúsculas
    Dado que acesso a página Web Tables
    E a tabela contém o registro de teste "SearchTarget"
    Quando pesquiso por "SEARCHTARGET"
    Então o registro "SearchTarget" aparece na tabela
    E a tabela contém 1 registro

  Cenário: Pesquisar sem correspondências
    Dado que acesso a página Web Tables
    Quando pesquiso por "no-match-bdd"
    Então nenhuma linha de registro é exibida

  Cenário: Editar registro existente
    Dado que acesso a página Web Tables
    E a tabela contém o registro de teste "EditTarget"
    Quando edito o registro "EditTarget"
    Então o formulário contém os dados atuais do registro "EditTarget"
    Quando preencho o campo "Department" com "Updated QA"
    E envio o cadastro
    Então o registro atualizado aparece na tabela
    E a tabela contém 4 registros

  Cenário: Navegar entre páginas e alterar o page size
    Dado que acesso a página Web Tables
    E a tabela contém onze registros de teste
    Então o paginador mostra "1 of 2"
    E os botões "First, Previous" estão desabilitados
    E os botões "Next, Last" estão habilitados
    Quando avanço uma página
    Então o paginador mostra "2 of 2"
    E o registro "Page08" aparece na tabela
    E os botões "First, Previous" estão habilitados
    E os botões "Next, Last" estão desabilitados
    Quando volto uma página
    Então o paginador mostra "1 of 2"
    Quando vou à última página
    Então o paginador mostra "2 of 2"
    Quando vou à primeira página
    Então o paginador mostra "1 of 2"
    Quando altero o page size para 20
    Então a tabela contém 11 registros
    E o paginador mostra "1 of 1"
    E os botões "First, Previous, Next, Last" estão desabilitados
