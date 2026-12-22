# Exemplo real: cadastro de missão

Calibragem no código que já está no repositório. Não é um cenário para recriar. Os títulos abaixo são os títulos antigos do spec: teste novo, gerado de Gherkin, usa o nome do cenário palavra por palavra e não segue essa redação.

Arquivos:

- `playwright/e2e/mission-control/register.spec.ts`
- `playwright/support/pages/mission-control/register.page.ts`
- `playwright/support/pages/mission-control/dash.page.ts`
- `playwright/support/pages/shared/toast.ts`
- `playwright/support/db.ts`

## O que o spec já faz

O `beforeEach` abre o login e autentica com o usuário do próprio arquivo. Isso é contexto de Mission Control, não massa de missão.

Cada teste declara um `Mission` com ID próprio.

| Teste existente | Pré-condição | Ação | Asserção no spec |
|---|---|---|---|
| `Deve cadastrar uma nova missao` | `cleanMission` | `dashPage.addButton` e `registerPage.submit` | toast com o texto da inclusão |
| `Nao deve cadastrar com codigo de missao incorreto` | nenhuma no banco; o ID `VTDUP01` é inválido | `submit` | `erromsg` com `Use o formato LP-0000` |
| `Nao deve cadastrar com codigo duplicado` | `cleanAndInsertMission` | `submit` | `erromsg` com `Já existe uma missão com este ID.` |

Não há `afterEach`. O Page Object de cadastro não recebe o ID de fora da massa do teste: `submit` recebe o `Mission` inteiro.

## O que copiar em código novo

- Import de `test` e `expect` por `../../support`.
- Massa importada de `../../support/db` e tipo de `../../support/types`.
- Acesso por `app.mission` e, no toast, `app.toast`.
- Locator de resultado exposto pelo Page Object (`title`, `erromsg`, `addButton`, `message`).
- Caminho de tela dentro do Page Object (`goToLogin` usa `/mission-control/login`).

## O que não copiar para arquivo novo

- `expect` dentro de `RegisterPage.submit` e de `LoginPage`. Isso fica onde está.
- Títulos sem acento e sem ser o nome de um cenário Gherkin.
- Os IDs `LP-NEW01`, `LP-DUP01` e `VTDUP01`.
- O locator CSS do alerta de login.

## Storefront, para contraste

`playwright/e2e/storefront/home.spec.ts` não semeia banco. Entra por `app.store.homePage.goto()` (`/`) e assere no spec: título da aba com `page` e visibilidade de `slogan`. Busca, assento, passageiro e pagamento ainda não têm Page Object. Eles entram em `playwright/support/pages/storefront/` e no grupo `store`, depois que a tela for vista no Playwright MCP.
