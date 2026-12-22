# Diagnóstico de falhas

Use ao rodar um teste recém-escrito e no modo `corrigir`.

## Onde olhar

1. A mensagem no terminal: linha, locator, esperado e recebido.
2. `test-results/` do teste que falhou (o config grava screenshot em `only-on-failure` e trace em `on-first-retry`).
3. O relatório HTML gerado pelo `reporter: 'html'`: `npx playwright show-report`.
4. Se a causa ainda não estiver clara, repita o caminho com o Playwright MCP. Feche a aba ao terminar.

Não altere `trace`, `screenshot` nem `reporter` no config.

## Classifique antes de editar

| Causa | Sinais | O que fazer |
|---|---|---|
| Locator | Elemento ausente, locator ambíguo, papel ou nome mudou | Ajuste o locator do Page Object na ordem da arquitetura |
| Sincronização | Passa às vezes; a ação ocorre antes da tela | Espere pelo estado visível na asserção ou na ação. Sem `waitForTimeout` e sem copiar o timeout de 10 segundos do logout |
| Dados | ID repetido, missão inexistente, sobra de outra execução | Ajuste `cleanMission` ou `cleanAndInsertMission` antes da ação. Não introduza `afterEach` |
| Ambiente | Aplicação fora em `localhost:3000`; banco inacessível; `Executable doesn't exist` | Não mude teste, URL nem connection string. Entregue como "não executado" com a mensagem. Chromium ausente: `npx playwright install chromium` só com autorização de quem pediu |
| Produto | A tela diverge do **Então** de forma estável | Não altere asserção, texto esperado nem título. Reporte esperado e observado |

## Correção

- Uma causa por vez. Rode de novo o arquivo no project certo depois de cada correção.
- Nunca altere asserção, valor esperado ou título para o teste passar.
- Nunca use `test.skip`, `test.only`, `retries` ou comentário para esconder a falha.
- Teste instável: confirme com o arquivo isolado, em série:

```bash
npx playwright test playwright/e2e/<modulo>/<arquivo>.spec.ts --project=<project> --repeat-each=3 --workers=1
```

Repetir o mesmo teste em paralelo com o mesmo ID de missão pode colidir no banco. Isso não é instabilidade do teste.

- Se a causa não fechar, entregue as evidências e as hipóteses sem editar o código.
