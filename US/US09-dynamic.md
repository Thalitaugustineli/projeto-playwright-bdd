# US09 — Dynamic Properties

## 1. História de Usuário

**Como** usuário do DemoQA,

**Quero** visualizar as alterações dinâmicas das propriedades dos botões,

**Para** identificar os diferentes comportamentos apresentados pela interface.

## 2. Contexto / Descrição

A página Dynamic Properties do DemoQA disponibiliza três funcionalidades que apresentam alterações dinâmicas após um período de 5 segundos:

- **Will enable 5 seconds:** botão inicialmente desabilitado que se torna habilitado após 5 segundos.
- **Color Change:** botão cuja cor do texto muda para vermelho após 5 segundos.
- **Visible After 5 Seconds:** botão inicialmente oculto que se torna visível após 5 segundos.

O sistema deve executar corretamente as alterações das propriedades dos elementos após o período determinado.

## 3. Regras de Negócio

- RN01 — O botão "Will enable 5 seconds" deve iniciar desabilitado e ser habilitado após 5 segundos.
- RN02 — O botão "Color Change" deve alterar a cor do texto para vermelho após 5 segundos.
- RN03 — O botão "Visible After 5 Seconds" deve iniciar oculto e tornar-se visível após 5 segundos.

## 4. Critérios de Aceite

**CA01 — Validar habilitação do botão Will enable 5 seconds**

- Dado que acesso a página Dynamic Properties;
- Quando visualizo o botão "Will enable 5 seconds";
- Então o botão deve estar inicialmente desabilitado;
- E após 5 segundos deve estar habilitado.

**CA02 — Validar alteração de cor do botão Color Change**

- Dado que acesso a página Dynamic Properties;
- Quando visualizo o botão "Color Change";
- Então após 5 segundos a cor do texto do botão deve mudar para vermelho.

**CA03 — Validar visibilidade do botão Visible After 5 Seconds**

- Dado que acesso a página Dynamic Properties;
- Quando acesso a página Dynamic Properties;
- Então o botão "Visible After 5 Seconds" deve estar inicialmente oculto;
- E após 5 segundos deve ficar visível.

## 5. Validações e Restrições

- O tempo de espera esperado para as alterações é de 5 segundos.
- A cor esperada para o botão Color Change é vermelha.
- O botão Will enable 5 seconds deve permitir interação após ser habilitado.
- O botão Visible After 5 Seconds deve estar presente e visível após o período determinado.

## 6. Fluxo da Funcionalidade

1. O usuário acessa a página Dynamic Properties.
2. O sistema apresenta os elementos disponíveis.
3. O botão Will enable 5 seconds permanece inicialmente desabilitado.
4. O botão Color Change apresenta sua cor original.
5. O botão Visible After 5 Seconds permanece inicialmente oculto.
6. Após 5 segundos, o sistema atualiza as propriedades dos elementos.
7. O usuário visualiza as alterações realizadas.

## 7. Fora do Escopo

- Validação de outros tipos de interação não disponibilizados na página.
- Alterações no comportamento original das funcionalidades.

## 8. Evidências / Referências

- Página: https://demoqa.com/dynamic-properties