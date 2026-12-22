# Revisão antes de entregar

Corrija o que falhar neste checklist. Só então entregue o resumo.

## Fidelidade ao cenário

- [ ] Teste novo tem o título igual ao nome do cenário (ou cenário + linha de Exemplos). Teste antigo não foi renomeado.
- [ ] Há uma asserção para cada **Então** e cada **E**, e nenhuma além delas. No login, essa asserção pode ser a chamada já existente a `validationAlert`.
- [ ] Nenhum passo, regra ou resultado foi inventado.
- [ ] Texto visto na tela e ausente na especificação está no resumo.

## Arquitetura

- [ ] Spec em `playwright/e2e/<modulo>/`, importando `{ test, expect }` de `../../support`.
- [ ] Page Object em `playwright/support/pages/<modulo>/`, ou em `shared/` só se os dois módulos usam o componente.
- [ ] Página nova registrada no grupo certo de `createApp` em `playwright/support/index.ts`.
- [ ] Nenhum `new` de Page Object no spec.
- [ ] Page Object novo sem `expect`, sem credencial, sem URL absoluta e sem ID de massa.
- [ ] `login.page.ts` e `register.page.ts` não foram refatorados fora do que o cenário pediu.
- [ ] Config, `package.json`, connection string e `baseURL` intactos.
- [ ] Nada foi escrito em `tests/`, `pages/` ou `support/` na raiz, nem em `src/`.

## Locators e esperas

- [ ] Locator novo segue `getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`.
- [ ] Não há `getByText`, XPath, `/..` nem classe CSS no código novo.
- [ ] Não há `waitForTimeout`.
- [ ] Não há timeout de 10 segundos copiado do logout.

## Dados

- [ ] ID de missão exclusivo, fora de `LP-NEW01`, `LP-DUP01` e `VTDUP01`.
- [ ] Pré-condição com `cleanMission` ou `cleanAndInsertMission`, sem `afterEach` novo.
- [ ] Nenhuma função nova de reserva ou ticket sem o formato da linha confirmado.
- [ ] Storefront sem asserção de contagem total ou posição na lista.
- [ ] `@faker-js/faker` não foi usado.

## Execução

- [ ] O arquivo rodou com `npx playwright test <arquivo> --project=<project>`.
- [ ] O resumo diz o que aconteceu. "Passou" só se essa execução passou.
- [ ] Rodou de novo em série (`--repeat-each=3 --workers=1`) sem mudar o resultado.
- [ ] Falha de produto está reportada com esperado e observado, sem asserção alterada.
- [ ] Não ficou `test.only`, `test.skip` nem asserção comentada.
