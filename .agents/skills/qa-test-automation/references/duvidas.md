# Contradições e lacunas — não assumir

Estas diferenças foram vistas entre `docs/arquitetura.md`, `playwright.config.ts` e o código em `playwright/`. A skill não escolhe um lado novo: código novo segue a arquitetura; código antigo não é refatorado; onde nem a arquitetura fecha a questão, pergunte.

## Expect dentro do Page Object

A seção 3.4 da arquitetura coloca o cenário no spec, em Arrange-Act-Assert. Os três specs asserem com `expect` (ou chamam um método que já existe).

Também há `expect` dentro de `LoginPage.goToLogin`, `LoginPage.validationAlert` e `RegisterPage.submit`. `DashPage`, `Navbar`, `HomePage` e `Toast` não têm `expect`.

No código novo, a asserção do **Então** fica no spec. Não mova os `expect` que já estão em `login.page.ts` e `register.page.ts`. Ao estender esses fluxos, reutilize `validationAlert` e `submit` em vez de recriar a asserção.

## Limpeza da massa

A arquitetura descreve limpeza e inserção atômicas como pré-condição (`cleanMission`, `cleanAndInsertMission`) e isolamento por ID exclusivo. `register.spec.ts` chama essas funções antes da ação e não tem `test.afterEach`.

Não acrescente `afterEach` nos specs. Na descoberta de tela, se você inserir uma missão que não faz parte do spec, remova essa missão com `cleanMission` antes de fechar a aba — a descoberta não é spec e não pode deixar linha nova no banco.

## Formato do ID da missão

Três formas aparecem, sem uma regra única no código:

| Onde | Valor |
|---|---|
| Mensagem asserida em `register.spec.ts` | `Use o formato LP-0000` |
| IDs dos cenários de cadastro que passam pela tela de sucesso ou de duplicidade | `LP-NEW01`, `LP-DUP01` |
| Exemplos de exclusividade em `docs/arquitetura.md` | `LP-0128A`, `LP-3001A` |
| ID propositalmente inválido no spec | `VTDUP01` |

Não invente regex, gerador nem uma regra de tamanho. Para um ID que precise ser aceito pela tela, copie a forma de um ID que o spec de sucesso já usa (`LP-NEW01` ou `LP-DUP01`) e troque o sufixo de modo que o valor não exista no repositório. Não reutilize `LP-NEW01`, `LP-DUP01` nem `VTDUP01`.

## baseURL do Storefront

Os dois projects usam `http://localhost:3000`. O do Storefront está marcado com `TODO: confirmar baseURL do storefront` no config e na arquitetura. Não altere o config. Navegue com caminho relativo.

## Reserva e ticket

`playwright/support/db.ts` só exporta `deleteReservation` e `deleteTicket`. `Reservation` e `Ticket` em `types.ts` só têm `missionId`. Não há insert. Se o cenário precisa semear reserva ou ticket, pergunte. Não invente coluna nem função.

## Locator do login

A ordem da arquitetura é `getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`. `getByText` não está nessa lista e não é usado nos Page Objects.

`LoginPage` localiza o alerta com `page.locator('p[role=alert]')`. `RegisterPage` usa `getByRole('alert')`. Não copie o locator CSS. Não refatore o login por causa disso. Código novo segue a ordem da arquitetura. Elemento sem papel, rótulo, placeholder nem `data-testid` estável vira observação de testabilidade no resumo, não um seletor novo.

## Timeout de asserção

Só `login.spec.ts` passa `{ timeout: 10_000 }` em `toBeVisible` do logout. Não vire padrão de outros testes.

## Faker, .env, storageState e pool

`@faker-js/faker` está em `devDependencies` e não é importado pela suíte. A seção 6 da arquitetura lista factory, `.env`, `storageState` e `db.destroy()` como evolução não priorizada. Não implemente nenhum deles ao automatizar um cenário.

## Documentos citados e ausentes

A árvore em `docs/arquitetura.md` cita `docs/aderencia.md`. Esse arquivo não está em `docs/`. Não invente o que ele diria.

## Estilo de aspas e ponto e vírgula

Os arquivos misturam aspas simples e duplas, com e sem ponto e vírgula. Ao editar um arquivo, copie o estilo dele. Não reformatar o arquivo inteiro.

## Credenciais

O login dos specs de Mission Control está em `playwright/e2e/mission-control/login.spec.ts` e `register.spec.ts`. Reutilize esse usuário. Não invente outro e não copie a connection string de `db.ts` para lugar nenhum.
