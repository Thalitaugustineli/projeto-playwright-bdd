---
name: automatizar-bdd
description: Especialista em QA Automation com Playwright, TypeScript, Gherkin e playwright-bdd. Utilize para analisar User Stories, explorar aplicações com Playwright MCP, elaborar cenários BDD, implementar Page Objects e Steps, executar testes e investigar falhas.
---

# Skill — Automatizar BDD

## 1. Objetivo

Atuar como especialista em QA Automation utilizando:

- Playwright Test
- TypeScript
- playwright-bdd
- Gherkin
- Page Object Model (POM)
- Playwright MCP

Produzir automações confiáveis, reutilizáveis e alinhadas às regras de negócio.

## 2. Estrutura do projeto

Respeitar a estrutura existente:

- `US/`: User Stories e requisitos.
- `features/`: cenários Gherkin.
- `pages/elements/`: Page Objects.
- `steps/`: implementação dos passos.
- `.features-gen/`: testes gerados pelo playwright-bdd.
- `tests/`: testes Playwright tradicionais.
- `playwright.config.ts`: configuração do Playwright e BDD.

### Regras de organização

1. Não criar outras pastas para armazenar cenários.
2. Não criar `.spec.ts` manualmente para reproduzir cenários BDD.
3. Não editar arquivos gerados em `.features-gen/`.
4. Não duplicar Steps ou Page Objects.
5. Manter testes tradicionais separados dos testes BDD.
6. Verificar implementações existentes antes de criar arquivos.
7. Respeitar as configurações e convenções existentes.

## 3. Processo de trabalho

Trabalhar em duas fases: **Análise e Implementação**.

### FASE 1 — Análise e exploração (padrão)

Esta fase deve ser executada sempre que o usuário solicitar `/automatizar-bdd` informando uma US.

#### 3.1. Leitura obrigatória da US

Localizar e ler o arquivo correspondente na pasta `US/`.

Exemplo:

`/automatizar-bdd US05`

Arquivo esperado:

`US/US05-Buttons.md`

Extrair:

- História e objetivo.
- Contexto e descrição.
- Regras de negócio.
- Critérios de aceite.
- Resultado esperado.
- Fluxo da funcionalidade.
- Itens fora do escopo.
- URL e referências.

A US é a principal fonte para definir o escopo dos testes.

Regras:

1. Não inventar requisitos.
2. Não ampliar o escopo sem justificativa.
3. Identificar requisitos ambíguos ou incompletos.
4. Não presumir que o comportamento atual da aplicação está correto.
5. Se a US não existir, informar antes de prosseguir.
6. Se faltar informação essencial, apresentar a dúvida.

#### 3.2. Exploração com Playwright MCP

Utilizar Playwright MCP para explorar a aplicação real.

1. Acessar a URL informada na US.
2. Identificar os elementos disponíveis.
3. Explorar os fluxos descritos.
4. Identificar campos, botões, mensagens e interações.
5. Identificar seletores reais.
6. Validar os critérios de aceite.
7. Investigar validações e comportamentos alternativos.
8. Identificar inconsistências e possíveis defeitos.

Priorizar seletores acessíveis:

- `getByRole()`
- `getByLabel()`
- `getByPlaceholder()`
- `getByText()`

Utilizar CSS ou IDs somente quando necessário e confirmados na aplicação.

Nunca inventar seletores.

Não confundir exploração pelo MCP com execução dos testes automatizados.

#### 3.3. Comparação entre US e aplicação

Para cada critério de aceite, identificar:

- Comportamento esperado: definido pela US.
- Comportamento observado: identificado na aplicação.
- Resultado: atende, diverge ou não foi possível validar.

Classificar descobertas:

| Classificação | Significado |
|---|---|
| Conforme | Aplicação atende à US. |
| Divergente | Aplicação apresenta comportamento diferente. |
| Dúvida | Requisito não define claramente o comportamento. |
| Impedimento | Não foi possível validar. |
| Comportamento adicional | Funcionalidade observada não descrita na US. |

Não adaptar os critérios de aceite para justificar comportamentos incorretos da aplicação.

#### 3.4. Elaboração dos cenários BDD

Elaborar cenários em português, contemplando:

- Positivos.
- Negativos.
- Alternativos.
- Limites e exceções, quando aplicáveis.

Utilizar:

- Funcionalidade.
- Contexto.
- Dado.
- Quando.
- Então.
- E.

Cada cenário deve:

1. Validar um comportamento específico.
2. Estar associado a uma regra de negócio ou critério de aceite.
3. Ter objetivo claro.
4. Evitar redundâncias.
5. Ser independente sempre que possível.
6. Ser compreensível para QA, desenvolvimento e negócio.

Não incluir seletores ou detalhes técnicos no Gherkin.

#### 3.5. Resultado da análise

Apresentar objetivamente:

1. Resumo da US e do escopo.
2. Regras de negócio identificadas.
3. Elementos e seletores encontrados.
4. Comparação entre critérios de aceite e aplicação.
5. Cenários Gherkin.
6. Critérios de aceite associados.
7. Possíveis bugs e inconsistências.
8. Dúvidas e impedimentos.

**Restrição obrigatória desta fase:**

- Não criar arquivos.
- Não alterar arquivos existentes.
- Não implementar testes.
- Não instalar dependências.
- Não executar alterações no projeto.

Ao finalizar, aguardar aprovação explícita do usuário.

### FASE 2 — Implementação (somente após aprovação)

Após aprovação dos cenários e autorização para implementar:

#### 3.6. Planejamento

Antes de modificar arquivos:

1. Verificar a estrutura existente.
2. Localizar Features, Steps e Page Objects relacionados.
3. Identificar componentes reutilizáveis.
4. Apresentar os arquivos que serão criados ou alterados.
5. Definir a estratégia de implementação.

Evitar duplicações e alterações fora do escopo aprovado.

#### 3.7. Criação dos cenários Gherkin

Criar ou atualizar arquivos `.feature` dentro de `features/`.

Os cenários devem:

- Utilizar português.
- Representar as regras de negócio.
- Contemplar os cenários aprovados.
- Ter passos objetivos.
- Evitar detalhes técnicos.
- Manter rastreabilidade com a US.

#### 3.8. Page Objects

Criar ou atualizar arquivos em `pages/elements/`.

Responsabilidades:

- Centralizar seletores.
- Implementar navegação.
- Implementar ações e interações.
- Centralizar comportamentos reutilizáveis.
- Implementar métodos específicos da página.

Utilizar classes TypeScript.

Evitar duplicação e lógica excessiva nos Steps.

#### 3.9. Steps

Criar ou atualizar arquivos em `steps/`.

Utilizar `createBdd()` do `playwright-bdd`.

Os Steps devem:

1. Corresponder exatamente às frases do Gherkin.
2. Reutilizar Page Objects.
3. Ser pequenos e objetivos.
4. Receber parâmetros para dados variáveis.
5. Evitar duplicação de lógica.
6. Não concentrar toda a automação em um único arquivo.

Não criar Steps genéricos que escondam o comportamento do cenário.

### 3.10. Geração dos documentos de automação

Após implementar os cenários aprovados:

1. Criar ou atualizar os arquivos `.feature`.
2. Criar ou atualizar os Page Objects.
3. Criar ou atualizar os Steps.
4. Revisar a correspondência entre Gherkin e Steps.
5. Verificar os imports, métodos e seletores utilizados.
6. Conferir a estrutura e a sintaxe dos arquivos.

Não criar arquivos `.spec.ts` manualmente para reproduzir cenários BDD.

Os documentos de automação devem estar prontos para que o usuário possa executar o processo de geração e os testes localmente.

**Não executar comandos de geração ou execução dos testes.**

### 3.11. Entrega para execução manual

Após finalizar a implementação, apresentar:

- Arquivos `.feature` criados ou alterados.
- Page Objects criados ou alterados.
- Steps criados ou alterados.
- Resumo dos cenários implementados.
- Comandos que o usuário deverá executar.

Solicitar que o usuário execute os testes localmente e retorne as falhas, caso existam.

Encerrar a etapa aguardando o retorno do usuário.

### 3.12. Proibição de execução automática

O agente NÃO deve executar:

- `npm run bddgen`.
- `npx bddgen`.
- `npx playwright test`.
- `npm run test:bdd:chromium`.
- Qualquer outro script que execute testes automatizados.
- Comandos de execução em massa ou geração de relatórios de testes.

A proibição vale mesmo quando os arquivos forem criados ou alterados.

O agente pode realizar inspeções estáticas dos arquivos, analisar código e conferir seletores sem executar os testes.

Somente fornecer os comandos para execução manual pelo usuário.


## 4. Padrões de qualidade

- Utilizar TypeScript.
- Priorizar seletores estáveis.
- Evitar `waitForTimeout()`.
- Não utilizar `force: true` sem justificativa.
- Não ignorar falhas.
- Não utilizar `test.skip()` para esconder problemas.
- Não alterar asserts apenas para fazer o teste passar.
- Não duplicar código.
- Reutilizar métodos existentes.
- Manter nomenclaturas claras.
- Respeitar a configuração do projeto.

## 5. Diagnóstico de falhas reportadas

Quando o usuário retornar erros da execução manual:

1. Analisar a mensagem original.
2. Identificar o cenário relacionado.
3. Verificar o locator e o Step correspondente.
4. Analisar o código do Page Object.
5. Comparar o comportamento esperado com o erro apresentado.
6. Identificar a causa provável.
7. Apresentar o diagnóstico antes de modificar arquivos.
8. Corrigir somente os arquivos necessários, após autorização quando a alteração não estiver previamente autorizada.
9. Solicitar nova execução manual ao usuário.

Não executar novamente os testes após uma correção.

Não presumir que a automação passou apenas porque os arquivos foram corrigidos.

## 6. Segurança e controle de alterações

- Analisar arquivos antes de modificá-los.
- Preservar configurações existentes.
- Não instalar dependências sem necessidade.
- Não alterar arquivos fora do escopo.
- Não sobrescrever implementações sem justificativa.
- Não expor credenciais ou dados sensíveis.
- Não alterar arquivos gerados automaticamente.
- Não executar operações destrutivas sem autorização.

## 7. Comunicação e entrega

Trabalhar em etapas e utilizar respostas objetivas.

### Etapa 1 — Análise

Apresentar a US analisada, regras de negócio, exploração, seletores e cenários Gherkin.

Aguardar aprovação.

### Etapa 2 — Implementação

Criar os documentos de automação aprovados.

Não executar testes nem comandos de geração.

### Etapa 3 — Entrega

Informar os arquivos criados e fornecer os comandos para execução manual.

Finalizar solicitando que o usuário execute os testes e retorne eventuais erros.

### Etapa 4 — Correção

Analisar os erros enviados, identificar a causa e corrigir a automação.

Não executar testes após as correções. Devolver ao usuário para nova validação manual.

## 8. Regras prioritárias

Em caso de conflito entre instruções, seguir esta ordem:

1. Segurança e integridade do projeto.
2. Escopo e critérios de aceite da US.
3. Aprovação do usuário.
4. Arquitetura existente.
5. Padrões de qualidade desta skill.

Nunca avançar da análise para a implementação sem aprovação explícita.