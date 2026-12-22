# Spec do Lunar Pass

## Onde e como importar

Arquivo em `playwright/e2e/<modulo>/<funcionalidade>.spec.ts`.

```ts
import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanMission, cleanAndInsertMission } from '../../support/db'
```

Importe `Mission` e o banco só quando o teste semeia missão. Login e home importam apenas `{ test, expect }`.

O parâmetro do teste é `{ app }`. Use `page` só quando a asserção é da página do Playwright e não de um Page Object, como `expect(page).toHaveTitle(...)` em `home.spec.ts`.

## Corpo

- **Contexto** comum no `test.beforeEach`, recebendo `{ app }` quando navega ou autentica.
- Dentro do teste: primeiro a massa e o estado, depois as ações, depois as asserções. Sem comentários de Arrange/Act/Assert.
- Um `test` por cenário, ou um por linha de Exemplos.
- Título novo igual ao nome do cenário. Título antigo permanece.

`beforeEach` de autenticação no Mission Control, quando o cenário começa já autenticado, é o de `register.spec.ts`: `goToLogin()` e `login` com o usuário desse arquivo. Não crie `storageState`.

## Asserções

- Uma asserção no spec para cada **Então** e cada **E**. Nenhuma a mais.
- Prefira asserções que esperam sozinhas: `toBeVisible`, `toHaveText`, `toContainText`, `toHaveURL`, `toBeDisabled`, `toHaveTitle`.
- `toHaveCount` só para elementos do próprio teste. No Storefront, não conte o catálogo inteiro.
- Valor exato do que a tela mostra para aquele resultado.
- Alerta de login: chame `app.mission.loginPage.validationAlert(texto)`. O `expect` já está nesse método. Não duplique a asserção no spec.
- Toast: `app.toast.message`, como em `register.spec.ts`.
- Erro de formulário de missão: `app.mission.registerPage.erromsg`.
- Não acrescente `{ timeout: 10_000 }` em asserção nova. Esse timeout existe só na visibilidade do logout.

## Esperas e isolamento

- Sem `waitForTimeout`.
- Sem `test.only`, `test.skip` ou asserção comentada.
- Sem depender da ordem dos testes. `fullyParallel` está ligado.
- Sem aumentar `retries` no config nem no teste. Em CI o config já define `retries: 2`; fora de CI, `0`.

## Nomes

Variáveis e Page Objects em inglês. Títulos novos, dados e textos esperados como na especificação e na tela, inclusive acentos. Não "corrigir" o português dos títulos antigos (`missoes`, `Nao deve`).
