# Descoberta de tela com o Playwright MCP

O cenário diz o que acontece. A tela diz papel, nome acessível e texto. Descubra isso antes de criar locator novo.

A interação com a aplicação nesta etapa usa o Playwright MCP, o mesmo meio de `docs/prompts/test-executor.md`. Não substitua por `curl`, script ou outro navegador. Esta etapa não produz o relatório Passou/Falhou/Bloqueado nem PNG em `output/` — isso é a skill `qa-test-executor`.

## Procedimento

1. Confirme que a aplicação responde em `http://localhost:3000`. O `webServer` do `playwright.config.ts` está comentado: não suba a aplicação pela configuração e não descomente o bloco. Se a URL não responder, não invente a tela. Siga só com Page Objects que já existem e entregue como "não executado".
2. Abra o caminho do cenário pelo Playwright MCP. Mission Control entra por `/mission-control/login`. A home do Storefront é `/`.
3. Leia o snapshot de acessibilidade de cada tela do caminho.
4. Execute as ações do **Quando** para ver o resultado do **Então**.
5. Anote, por tela, o caminho relativo, o elemento e o locator na ordem da arquitetura.
6. Feche a aba ao terminar e confirme o fechamento.

## Dados durante a descoberta

- Login do Mission Control: o usuário já usado em `playwright/e2e/mission-control/login.spec.ts`. Não invente outro.
- Não altere as missões `LP-NEW01`, `LP-DUP01` nem `VTDUP01`.
- Se precisar semear uma missão, use um ID exclusivo na forma de `LP-NEW01` ou `LP-DUP01`, sem reutilizar esses dois, e as funções de `playwright/support/db.ts`. Antes de fechar a aba, chame `cleanMission` nessa missão.
- Não há insert de reserva nem de ticket. Não improvise.
- Não conclua pagamento nem reserva real só para explorar. O pagamento do Storefront, na documentação funcional, é simulado; mesmo assim, não invente cartão que a tela não tenha mostrado.

## Locator

Ordem de `docs/arquitetura.md`, seção 3.2:

| Prioridade | Locator | Quando |
|---|---|---|
| 1 | `getByRole(papel, { name })` | Botão, link, título, textbox, spinbutton, alerta, dialog |
| 2 | `getByLabel(rótulo)` | Campo associado a rótulo, como o select "Base lunar" |
| 3 | `getByPlaceholder(texto)` | Campo identificado pela dica, como os do login |
| 4 | `getByTestId(id)` | Quando os três anteriores não identificam o elemento. Exemplo já usado: `mission-form-return-date` |

Não use `getByText`, XPath, `/..` nem classe CSS. O `page.locator('p[role=alert]')` de `login.page.ts` é exceção antiga: não copie.

Se o snapshot não mostrar o elemento desabilitado, confira o estado antes de planejar um clique. Anote o texto de cada mensagem que o cenário verifica. Quando a asserção depende de um estado (alerta, vazio, esgotado), confirme na tela que o estado oposto também existe, para a asserção não passar por acaso.
