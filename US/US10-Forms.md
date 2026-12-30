# US10 — Validar preenchimento de formulário

## 1. História de Usuário

**Como** usuário do DemoQA,

**Quero** validar o preenchimento e o envio dos campos disponíveis no formulário Practice Form,

**Para** garantir que os dados informados sejam processados corretamente e apresentados após o envio.

## 2. Contexto / Descrição

A página Practice Form do DemoQA disponibiliza um formulário para preenchimento de dados pessoais e informações complementares.

O formulário possui os seguintes campos:

- First Name;
- Last Name;
- Email;
- Gender;
- Mobile Number;
- Date of Birth;
- Subjects;
- Hobbies;
- Picture;
- Current Address;
- State;
- City.

O sistema deve permitir o preenchimento dos campos, validar os dados informados e apresentar as informações cadastradas em um modal após o envio bem-sucedido.

## 3. Regras de Negócio

- **RN01** — Os campos First Name, Last Name, Email, Gender e Mobile Number devem ser obrigatoriamente preenchidos.
- **RN02** — Os campos opcionais podem permanecer vazios sem impedir o envio do formulário.
- **RN03** — O campo Date of Birth apresenta uma data padrão e não deve ser considerado obrigatório.
- **RN04** — O campo Gender deve permitir a seleção de apenas uma opção.
- **RN05** — O campo Mobile Number deve aceitar exclusivamente números, respeitando a quantidade de 10 dígitos.

## 4. Critérios de Aceite

**CA01 — Enviar formulário com dados válidos**

- Dado que estou na página Practice Form,
- Quando preencho todos os campos com dados válidos,
- E aciono o botão Submit,
- Então o formulário deve ser enviado com sucesso,
- E um modal deve ser apresentado contendo os dados informados.

**CA02 — Impedir envio com campos obrigatórios não preenchidos**

- Dado que estou na página Practice Form,
- Quando deixo um ou mais campos obrigatórios sem preenchimento,
- E aciono o botão Submit,
- Então o formulário não deve ser enviado,
- E o modal de confirmação não deve ser apresentado.

**CA03 — Impedir envio com dados em formato inválido**

- Dado que estou na página Practice Form,
- Quando preencho os campos com informações em formato inválido,
- E aciono o botão Submit,
- Então o formulário não deve ser enviado,
- E o modal de confirmação não deve ser apresentado.

**CA04 — Enviar formulário com campos opcionais vazios**

- Dado que estou na página Practice Form,
- Quando preencho todos os campos obrigatórios com dados válidos,
- E mantenho os campos opcionais sem preenchimento,
- E aciono o botão Submit,
- Então o formulário deve ser enviado com sucesso,
- E o modal deve apresentar os dados informados, mantendo vazios os campos opcionais não preenchidos.

## 5. Validações e Restrições

**Campos obrigatórios:**
- First Name;
- Last Name;
- Email;
- Gender;
- Mobile Number.

**Validações de formato:**

- Email: deve respeitar o formato de endereço de e-mail válido (exemplo: name@example.com).
- Gender: deve permitir a seleção de apenas uma opção.
- Mobile Number: deve conter exatamente 10 dígitos