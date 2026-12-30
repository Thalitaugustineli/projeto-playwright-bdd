# Automação de Testes com Playwright e BDD

Projeto de automação de testes desenvolvido com Playwright, TypeScript e playwright-bdd sobre o site público [DemoQA](https://demoqa.com/).

> **Status:** projeto em desenvolvimento — aproximadamente 50% concluído. Novas funcionalidades e cenários estão sendo implementados gradualmente.

## Objetivo

Demonstrar, por meio de testes automatizados, conhecimentos em:

- Playwright Test;
- TypeScript;
- Gherkin;
- Behavior-Driven Development;
- Page Object Model;
- validação de interfaces web;
- organização e manutenção de suítes automatizadas;
- execução local e em GitHub Actions;
- geração de relatórios HTML.

O DemoQA foi utilizado como aplicação de testes por disponibilizar componentes comuns a sistemas web, como formulários, tabelas, botões, links, uploads, downloads e elementos dinâmicos.

## Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente de execução do JavaScript |
| [TypeScript](https://www.typescriptlang.org/) | Implementação dos Page Objects e Steps |
| [Playwright Test](https://playwright.dev/) | Execução dos testes automatizados |
| [playwright-bdd](https://github.com/rosen-bridge/playwright-bdd) | Conversão de cenários Gherkin em testes Playwright |
| [Gherkin](https://cucumber.io/docs/gherkin/) | Escrita dos cenários em linguagem compreensível |
| [GitHub Actions](https://docs.github.com/actions) | Execução automatizada no processo de integração contínua |
| HTML Report | Visualização dos resultados das execuções |

## Abordagem adotada

Os testes seguem a abordagem Behavior-Driven Development:

1. Os comportamentos são descritos em arquivos `.feature`.
2. Os cenários são escritos em português.
3. Os passos são implementados em arquivos `steps/`.
4. Os elementos e interações são centralizados em Page Objects.
5. O `playwright-bdd` gera os testes em `.features-gen/`.
6. O Playwright executa os testes nos navegadores configurados.

Os testes são organizados segundo o Page Object Model:

- **Feature:** define o comportamento esperado.
- **Steps:** conecta o Gherkin aos métodos da aplicação.
- **Page Object:** centraliza locators e ações da página.
- **Configuração:** controla navegadores, relatórios e execução paralela.

## Funcionalidades automatizadas

| Funcionalidade | Cenários principais |
|---|---|
| Text Box | Envio válido, e-mail inválido, preenchimento parcial e formulário vazio |
| Check Box | Expansão da árvore, seleção hierárquica e estados dos pais |
| Radio Button | Seleção, alternância e opção desabilitada |
| Web Tables | Cadastro, validação, pesquisa, edição, paginação e page size |
| Buttons | Clique simples, duplo clique e clique com botão direito |
| Links | Abertura de links em nova aba |
| Broken Links | Navegação para links válido e quebrado |
| Upload and Download | Download JPEG e seleção de arquivo |
| Dynamic Properties | Habilitação, cor e visibilidade dinâmicas |
| Practice Form | Campos obrigatórios, formatos, celular e modal |

Os arquivos Gherkin estão em `features/elements/`. Foram identificados 48 cenários ou definições de cenários no projeto atual.

## Estrutura do projeto

```text
projeto-playwright-bdd/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── .features-gen/
│   └── features/
├── US/
├── arquivos/
│   ├── download/
│   └── upload/
├── features/
│   └── elements/
├── pages/
│   └── elements/
├── steps/
│   └── elements/
├── test-results/
├── tests/
├── playwright-report/
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

### Responsabilidade dos principais diretórios

| Diretório ou arquivo | Responsabilidade |
|---|---|
| `US/` | Histórias de usuário e requisitos relacionados às funcionalidades |
| `features/elements/` | Cenários Gherkin de negócio |
| `pages/elements/` | Page Objects, locators e ações das páginas |
| `steps/elements/` | Implementação dos passos Gherkin |
| `.features-gen/` | Arquivos gerados pelo playwright-bdd |
| `playwright.config.ts` | Configuração de executores, browsers, relatório e base URL |
| `package.json` | Dependências e scripts disponíveis |
| `package-lock.json` | Versões exatas das dependências instaladas |
| `playwright-report/` | Relatório HTML gerado pelo Playwright |
| `test-results/` | Evidências e contextos das falhas |
| `arquivos/upload/` | Arquivo utilizado nos cenários de upload |
| `arquivos/download/` | Destino dos arquivos baixados |
| `.github/workflows/playwright.yml` | Execução dos testes no GitHub Actions |
| `tests/` | Diretório reservado para testes tradicionais |

> Os arquivos dentro de `.features-gen/` são gerados automaticamente e não devem ser editados manualmente.

## Pré-requisitos

Antes de executar o projeto, instale:

- Git;
- Node.js na versão LTS;
- NPM;
- Navegadores suportados pelo Playwright.

As dependências do projeto são informadas em `package.json` e `package-lock.json`.

## Instalação e execução

### 1. Instalar o Node.js

Acesse a página oficial de [downloads do Node.js](https://nodejs.org/) e instale uma versão LTS.

Confirme a instalação:

```bash
node --version
npm --version
```

### 2. Clonar o repositório

Substitua a URL abaixo pela URL do repositório no GitHub:

```bash
git clone <URL-DO-REPOSITORIO>
```

### 3. Acessar o diretório do projeto

```bash
cd projeto-playwright-bdd
```

### 4. Instalar as dependências

```bash
npm ci
```

O comando `npm ci` instala exatamente as versões registradas no `package-lock.json`.

### 5. Instalar os navegadores do Playwright

```bash
npx playwright install
```

Esse comando instala Chromium, Firefox e WebKit.

Para ambientes Linux que exigem bibliotecas adicionais, o projeto utiliza esta opção no GitHub Actions:

```bash
npx playwright install --with-deps
```

### 6. Executar todos os testes

```bash
npm run test:bdd
```

Esse comando:

1. Executa a geração dos testes BDD;
2. Executa os testes nos três projetos configurados;
3. Gera o relatório HTML.

Também é possível executar diretamente todos os testes Playwright:

```bash
npx playwright test
```

### 7. Executar apenas no Chromium

```bash
npm run test:bdd:chromium
```

Esse comando gera os testes BDD e executa o projeto Chromium.

### 8. Executar um cenário específico

Primeiro, gere os testes BDD:

```bash
npm run bddgen
```

Depois, use o título do cenário no filtro:

```bash
npx playwright test --grep "Enviar formulário com todos os dados válidos" --project=chromium
```

O parâmetro `--grep` filtra cenários pelo texto informado.

## Relatórios e evidências

O projeto utiliza o HTML Reporter nativo do Playwright.

### Gerar e executar os testes

O script `test:bdd` gera os testes BDD e cria o relatório durante a execução.

```bash
npm run test:bdd
```

### Visualizar o relatório HTML

Com os testes já executados:

```bash
npm run report
```

O relatório é aberto pelo servidor local do Playwright.

Os resultados HTML ficam em:

```text
playwright-report/index.html
```

O projeto configura:

- `screenshot: only-on-failure`;
- `trace: on-first-retry`;
- relatório HTML;
- duas tentativas em ambiente de CI;
- execução paralela.

As falhas podem ser analisadas em `test-results/`, que contém capturas de tela e contextos de erro gerados pelo Playwright.

O projeto não possui integração configurada com Allure.

## Configuração dos navegadores

O projeto está configurado para executar em:

- Chromium;
- Firefox;
- WebKit.

A configuração está definida em `playwright.config.ts`.

O projeto utiliza como base:

```text
https://demoqa.com
```

## Solução de problemas

### Dependências não instaladas

```bash
npm ci
```

### Navegadores não encontrados

```bash
npx playwright install
```

### Limpar e reconstruir a geração BDD

```bash
npm run bddgen
```

Não altere arquivos dentro de `.features-gen/`; eles são gerados automaticamente.

### Dependências bloqueadas no Windows

Abra o terminal como administrador e execute:

```bash
npm ci
npx playwright install
```

### Falha ao visualizar o relatório

Confirme que os testes foram executados e que existe o diretório `playwright-report/`:

```bash
npm run report
```

## Conhecimentos demonstrados

- Automação com Playwright Test;
- Uso de locators de papel, texto, placeholder e identificadores confirmados;
- Testes BDD em português;
- Implementação do padrão Page Object Model;
- Organização de Steps reutilizáveis;
- Cenários positivos, negativos e alternativos;
- Validação de formulários;
- Interações com mouse;
- Upload e download de arquivos;
- Navegação entre abas;
- Elementos dinâmicos;
- Paginação e pesquisa;
- Validação de estados habilitado e desabilitado;
- Configuração de navegador;
- Execução paralela;
- Evidências de falha;
- Integração com GitHub Actions;
- Geração de relatório HTML.

## Status de desenvolvimento

**Progresso estimado: 50%.**

### Implementado

- 10 funcionalidades Gherkin;
- 48 cenários ou definições de cenários;
- Page Objects para todas as funcionalidades implementadas;
- Steps correspondentes às features;
- Automação em três navegadores;
- Relatório HTML;
- Execução em GitHub Actions;
- Evidências de falha;
- Cenários da US05 à US10, com algumas coberturas ainda parciais.

### Pendente

- Configurar User Stories US01 a US04;
- Completar o cenário das chamadas de API da US06;
- Completar as validações de imagens da US07;
- Expandir a cobertura de cenários adicionais da US10;
- Validar Subjects, Hobbies, Picture, State e City na prática;
- Criar cenários para outros componentes DemoQA ainda não automatizados;
- Ampliar cenários negativos e de limite;
- Revisar divergências entre requisitos das User Stories e comportamento atual da aplicação;
- Consolidar a estabilidade da suíte nos três navegadores.

O projeto continuará evoluindo com novas funcionalidades e cenários gradualmente.

## Próximas melhorias

- Completar a cobertura das User Stories existentes;
- Automatizar os links de API da página Links;
- Adicionar validação de imagens válidas e quebradas;
- Expandir a cobertura do Practice Form;
- Adicionar cenários para os componentes restantes da categoria Elements;
- Padronizar melhor o uso dos Page Objects;
- Rever cenários que refletem divergências encontradas na aplicação;
- Incluir validações adicionais de mensagens e estados;
- Adicionar badge de execução do GitHub Actions;
- Ampliar a documentação dos requisitos e da execução;
- Adicionar exemplos de falhas e evidências no repositório.

## Links oficiais

- [DemoQA](https://demoqa.com/)
- [Playwright](https://playwright.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [playwright-bdd](https://github.com/rosen-bridge/playwright-bdd)
- [Node.js](https://nodejs.org/)
- [GitHub Actions](https://docs.github.com/actions)
- [Gherkin](https://cucumber.io/docs/gherkin/)