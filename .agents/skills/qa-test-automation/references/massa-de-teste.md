# Massa de teste do Lunar Pass

A pré-condição de missão é banco, via Kysely, não um fluxo longo de UI. A conexão já está em `playwright/support/db.ts`. Não a altere, não a copie e não a mova para `.env`.

## Funções existentes

| Função | Uso |
|---|---|
| `cleanMission(mission)` | Apaga ticket, reserva e missão desse `id`, nesta ordem |
| `cleanAndInsertMission(mission)` | `cleanMission` e em seguida `insertMission` |
| `insertMission(mission)` | Insere a missão. Quem chama precisa ter limpado antes se o ID pode existir |
| `deleteMission(id)` | Apaga só a linha em `missions` |
| `deleteReservation(missionId)` | Apaga reservas da missão |
| `deleteTicket(missionId)` | Apaga tickets da missão |

O tipo `Mission` tem somente: `id`, `rocket`, `baseId`, `departureDate`, `returnDate`, `price`. Não acrescente campo.

Não existem funções de insert para reserva nem ticket, e os tipos `Reservation` e `Ticket` só têm `missionId`. Sem o formato da linha, não crie insert. Pergunte.

## Como os specs preparam dados

`register.spec.ts`:

- Cadastro pela UI: `cleanMission(mission)` antes de abrir o formulário, para o ID estar livre.
- Missão que já deve existir: `cleanAndInsertMission(mission)` antes da ação.
- Não há `test.afterEach`. Não crie.

Login e home não semeiam banco.

`formatDate` não é massa. É formato de exibição (`dd de mmm. de yyyy`) para data `YYYY-MM-DD`.

## Regras

1. **ID exclusivo.** Procure no repositório antes de escolher. Não reutilize `LP-NEW01`, `LP-DUP01` nem `VTDUP01`. Quando o ID precisa ser aceito pela tela, copie a forma de `LP-NEW01` ou `LP-DUP01` e troque só o sufixo. Não transforme a mensagem `Use o formato LP-0000` nem os exemplos `LP-0128A` e `LP-3001A` da arquitetura em gerador: a mensagem é asserção de erro, e esses exemplos só ilustram exclusividade.
2. **Não dependente de outro teste.** Cada spec que usa missão limpa e prepara o próprio ID antes da ação.
3. **Dados coerentes com o que não está em teste.** Os cenários de cadastro usam `rocket: 'Starship'`, `baseId: 'aurora'`, partida `2028-12-23`, retorno `2028-12-30` (sete dias, coerente com a estadia fixa descrita na documentação do Storefront) e `price: 1000.00`. Reaproveite esses valores quando o cenário não varia o campo. `baseId: 'aurora'` é o único valor de base que o spec já envia em `selectOption`. Não invente o value das outras bases sem ter visto o select na tela.
4. **Storefront.** Assira a missão semeada pelo teste, localizada pelo ID. Nunca contagem total de missões nem posição fixa na lista. A vitrine é compartilhada.
5. **Não altere** usuário de login, connection string nem missão de outro spec.
6. **Não use** `@faker-js/faker`. Está instalado e fora do padrão atual.

Se faltar uma operação de missão que se encaixa nas funções e colunas já existentes, estenda `db.ts` no mesmo estilo (bloco `// ---- missions ----`, Kysely, sem nova dependência) e registre no resumo. Se a estrutura não estiver no tipo ou no arquivo, pergunte.
