import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanAndInsertMission } from '../../support/db'

const MISSIONS: Mission[] = [
  {
    id: 'LP-ALPHA01',
    rocket: 'Starship',
    baseId: 'alpha',
    departureDate: '2028-12-20',
    returnDate: '2028-12-27',
    price: 1000.00
  },
  {
    id: 'LP-ORION01',
    rocket: 'Falcon 9',
    baseId: 'orion',
    departureDate: '2028-12-15',
    returnDate: '2028-12-22',
    price: 1200.00
  },
  {
    id: 'LP-AURORA01',
    rocket: 'Starship',
    baseId: 'aurora',
    departureDate: '2028-12-25',
    returnDate: '2029-01-01',
    price: 1100.00
  },
  {
    id: 'LP-SELENE01',
    rocket: 'Falcon Heavy',
    baseId: 'selene',
    departureDate: '2028-12-10',
    returnDate: '2028-12-17',
    price: 1300.00
  }
]

test.describe('Busca de Missões', () => {
  test.beforeEach(async () => {
    for (const m of MISSIONS) {
      await cleanAndInsertMission(m)
    }
  })

  test('Buscar missões para todas as bases lunares disponíveis', async ({ app }) => {
    await app.store.missionsPage.goto()

    await expect(app.store.missionsPage.resultsHeading).toBeVisible()

    const bases = await app.store.missionsPage.getMissionBases()
    const uniqueBases = [...new Set(bases.map(b => b.toLowerCase().replace('base lunar ', '')))]
    expect(uniqueBases.sort()).toEqual(['alpha', 'aurora', 'orion', 'selene'])

    const dates = await app.store.missionsPage.getDepartureDates()
    const sortedDates = [...dates].sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
    expect(dates).toEqual(sortedDates)
  })
})