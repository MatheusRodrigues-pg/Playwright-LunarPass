# Do Gherkin ao teste no Lunar Pass

O Gherkin declarativo descreve comportamento, sem clique nem locator. A automação traduz o cenário para a suíte em `playwright/` sem acrescentar regra.

A especificação pode estar em `docs/` ou colada na conversa, em texto, **negrito** ou arquivo `.feature`.

## Como cada parte vira código

| Gherkin | No teste | Como neste projeto |
|---|---|---|
| **Contexto** | `test.beforeEach` | O que todos os cenários do arquivo fazem antes. Em Mission Control, os specs de login e cadastro abrem `/mission-control/login`; o de cadastro também autentica |
| **Dado** | Arrange | Missão pela função de `playwright/support/db.ts` quando o estado é dado de banco. Pela tela só quando o cenário pede a ação do usuário |
| **Quando** | Act | Métodos do Page Object já registrados em `app` |
| **Então** / **E** | Assert no spec | Uma asserção por resultado, no locator exposto pelo Page Object |
| **Esquema do Cenário** + **Exemplos** | Um `test` por linha | Dados da linha no título e na massa. A coluna de justificativa técnica não vira asserção |
| Anotação de rastreabilidade (*Regra de origem*, RF, RN) | Nada | Não vira código |

Não marque as partes com `// Arrange`, `// Act` ou `// Assert`. Os specs atuais não usam esses comentários. A ordem do corpo é que separa as partes.

## Título

Vale para teste novo. Não renomeie os specs já existentes (`Deve autenticar no controle de missoes` e os demais).

- Cenário: o nome exato. `Cenário: Buscar missões filtrando por uma base específica` vira `test('Buscar missões filtrando por uma base específica', ...)`.
- Esquema do Cenário: nome mais a identificação da linha, por exemplo `Validar os limites dos dados de identificação obrigatórios | tamanho_nome: 2, tamanho_passaporte: 15`.
- Um arquivo `*.spec.ts` por funcionalidade, na pasta do módulo. Login fica em `login.spec.ts`, cadastro de missão em `register.spec.ts`, vitrine em `home.spec.ts`. Funcionalidade que ainda não tem arquivo ganha um nome curto em inglês na mesma pasta (`playwright/e2e/storefront/`, `playwright/e2e/mission-control/`).

## Quando o cenário não basta

| Situação | O que fazer |
|---|---|
| O **Então** não diz o que verificar | Pergunte antes de escrever |
| O **Então** descreve uma mensagem sem o texto exato | Use o texto da tela e registre no resumo: "texto observado, não definido na especificação" |
| O **Quando** é uma ação que a tela impede | Não force o clique. Assira o estado observável no spec |
| O **Então** não tem elemento correspondente na tela | Automatize só o que a tela mostra e registre a divergência no resumo |
| O **Dado** pede estado que `db.ts` não sabe criar (reserva, ticket, assento ocupado) | Pergunte. Não simule por outro caminho |
| Há decisão de negócio em aberto na especificação | Não automatize. Registre como pendente |
| A tela diverge do **Então** | Deixe o teste falhando e reporte |

## Módulo do cenário

- Autenticação, painel, cadastro de missão e navegação do controle: project `mission-control`, fixture `app.mission`.
- Busca, vitrine, assento, passageiro, pagamento e ticket do viajante: project `storefront`, fixture `app.store`.
- Toast de feedback já existe em `app.toast` e é compartilhado.

Se o cenário não indicar o módulo, pergunte.
