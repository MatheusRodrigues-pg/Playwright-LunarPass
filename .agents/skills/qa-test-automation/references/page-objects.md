# Page Objects do Lunar Pass

Page Object fica em `playwright/support/pages/<modulo>/`. O spec fala com ele só pela fixture `app` de `playwright/support/index.ts`. Nenhum spec faz `new Pagina(page)`.

## Onde registrar

Em `createApp`, no grupo do módulo:

- Mission Control: `mission` (`loginPage`, `dashPage`, `registerPage`, `navbar`)
- Storefront: `store` (`homePage`)
- Componente usado pelos dois módulos: raiz do objeto, como `toast`

O tipo `App` é `ReturnType<typeof createApp>`. Não declare uma interface paralela.

Import do spec, a partir de `playwright/e2e/<modulo>/`:

```ts
import { test, expect } from '../../support'
```

Import de domínio dentro do Page Object, a partir de `playwright/support/pages/<modulo>/`:

```ts
import { Mission } from '../../types'
import { formatDate } from '../../helpers'
```

## Arquivos que já existem

| Arquivo | Classe | Fixture | O que já faz |
|---|---|---|---|
| `pages/mission-control/login.page.ts` | `LoginPage` | `app.mission.loginPage` | `goToLogin`, `login`, `validationAlert` |
| `pages/mission-control/dash.page.ts` | `DashPage` | `app.mission.dashPage` | locator `addButton` |
| `pages/mission-control/register.page.ts` | `RegisterPage` | `app.mission.registerPage` | `title`, `erromsg`, `submit(mission)` |
| `pages/mission-control/navbar.ts` | `Navbar` | `app.mission.navbar` | locator `logout` |
| `pages/storefront/home.page.ts` | `HomePage` | `app.store.homePage` | `slogan`, `goto` |
| `pages/shared/toast.ts` | `Toast` | `app.toast` | locator `message` |

Reutilize esses métodos. Ao completar um arquivo, acrescente locator ou método sem alterar o que já existe. Se a mudança exigir alterar comportamento atual, pergunte antes.

Página nova: classe com sufixo `Page` e arquivo `<nome>.page.ts`. Componente que não é uma tela: sem sufixo `Page` e sem `.page` no arquivo, como `navbar.ts` e `toast.ts`.

## Forma do código novo

Modelo mais próximo de uma tela só com locators: `HomePage`, `DashPage`, `Navbar`, `Toast`.

- Construtor recebe `page: Page`.
- Locator que o spec precisa asserir é propriedade `readonly`, criado no construtor.
- Ação do usuário é método com os dados por parâmetro: `goto`, `goToLogin`, `login`, `submit`.
- `goto` usa caminho relativo.
- Sem URL absoluta, sem credencial e sem massa de teste dentro do Page Object.
- Sem `expect` em arquivo novo. Asserção do cenário fica no spec.
- Sem `waitForTimeout`.
- Data exibida no formato da aplicação passa por `formatDate` de `playwright/support/helpers.ts` quando o valor de origem é `YYYY-MM-DD`, como `RegisterPage` já faz para a data de retorno. Não reimplemente o mês abreviado.

Locator na ordem da arquitetura: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`.

Elemento que depende de um dado da missão vira método que devolve `Locator`, recebendo o identificador. Não amarre o Page Object a um ID fixo.

Siga aspas, ponto e vírgula e indentação do arquivo que você está editando. Arquivo novo do Storefront pode seguir `home.page.ts` (aspas simples). Arquivo novo do Mission Control pode seguir `dash.page.ts`.

## O que não fazer

- Não instanciar Page Object no spec.
- Não mover `navbar.ts` para `shared/`.
- Não colocar Page Object em `pages/` na raiz.
- Não refatorar o `expect` já presente em `login.page.ts` e `register.page.ts`.
- Não trocar `page.locator('p[role=alert]')` do login enquanto o pedido não for esse.
