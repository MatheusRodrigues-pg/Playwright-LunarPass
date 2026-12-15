import { randomUUID } from 'node:crypto'
import { test, expect } from '../../support'
import { LunarBase, Mission, Ticket } from '../../support/types'
import {
  cleanAndInsertLunarBase,
  cleanAndInsertMission,
  cleanLunarBase,
  insertReservation,
  insertTickets,
} from '../../support/db'

test.describe('Busca de Missões', () => {
  test('Buscar missões para todas as bases lunares disponíveis', async ({ app }) => {
    const missions: Mission[] = [
      {
        id: 'LP-ALPHA01',
        rocket: 'Starship',
        baseId: 'alpha',
        departureDate: '2028-12-20',
        returnDate: '2028-12-27',
        price: 1000.00,
      },
      {
        id: 'LP-ORION01',
        rocket: 'Falcon 9',
        baseId: 'orion',
        departureDate: '2028-12-15',
        returnDate: '2028-12-22',
        price: 1200.00,
      },
      {
        id: 'LP-AURORA01',
        rocket: 'Starship',
        baseId: 'aurora',
        departureDate: '2028-12-25',
        returnDate: '2029-01-01',
        price: 1100.00,
      },
      {
        id: 'LP-SELENE01',
        rocket: 'Falcon Heavy',
        baseId: 'selene',
        departureDate: '2028-12-10',
        returnDate: '2028-12-17',
        price: 1300.00,
      },
    ]

    for (const mission of missions) {
      await cleanAndInsertMission(mission)
    }

    await app.store.homePage.goto()
    await app.store.homePage.searchMissions()

    await expect(app.store.missionsPage.missionBase('LP-ALPHA01')).toHaveText('Base Lunar Alpha')
    await expect(app.store.missionsPage.missionBase('LP-ORION01')).toHaveText('Base Lunar Orion')
    await expect(app.store.missionsPage.missionBase('LP-AURORA01')).toHaveText('Base Lunar Aurora')
    await expect(app.store.missionsPage.missionBase('LP-SELENE01')).toHaveText('Base Lunar Selene')

    const codes = await app.store.missionsPage.getMissionCodes()
    const seededOrder = codes.filter(code =>
      ['LP-ALPHA01', 'LP-ORION01', 'LP-AURORA01', 'LP-SELENE01'].includes(code)
    )
    
    expect(seededOrder).toEqual(['LP-SELENE01', 'LP-ORION01', 'LP-ALPHA01', 'LP-AURORA01'])
  })

  test('Buscar missões filtrando por uma base específica', async ({ app }) => {
    const alphaMission: Mission = {
      id: 'LP-FLT01',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-11-10',
      returnDate: '2028-11-17',
      price: 1000.00,
    }
    const orionMission: Mission = {
      id: 'LP-FLT02',
      rocket: 'Falcon 9',
      baseId: 'orion',
      departureDate: '2028-11-12',
      returnDate: '2028-11-19',
      price: 1200.00,
    }

    await cleanAndInsertMission(alphaMission)
    await cleanAndInsertMission(orionMission)

    await app.store.homePage.goto()
    await app.store.homePage.searchMissions(['Base Lunar Alpha'])

    await expect(app.store.missionsPage.missionCard(alphaMission.id)).toBeVisible()
    await expect(app.store.missionsPage.missionCard(orionMission.id)).not.toBeVisible()
    await expect(app.store.missionsPage.nonMatchingBaseCards('Base Lunar Alpha')).toHaveCount(0)

    await expect(app.store.missionsPage.resultsHeading).toHaveText(/^\d+ miss(?:ão|ões) disponíve(?:l|is)$/)
    await expect(app.store.missionsPage.activeFilterSummary).toHaveText('Base Base Lunar Alpha')
  })

  test('Lidar com ausência de missões para os filtros', async ({ app }) => {
    const emptyBase: LunarBase = {
      id: 'empty-base',
      name: 'Base Lunar Vazia',
      shortName: 'Vazia',
      tagline: 'Cratera Kepler',
      description: 'Base lunar exclusiva para validar busca sem missões vigentes.',
      imageUrl: null,
      sortOrder: 99,
      isActive: true,
    }

    await cleanAndInsertLunarBase(emptyBase)

    await app.store.homePage.goto()
    await app.store.homePage.searchMissions([emptyBase.name])

    await expect(app.store.missionsPage.emptyStateMessage).toContainText(
      'Nenhuma missão programada com esses filtros.'
    )
    await expect(app.store.missionsPage.clearFiltersLink).toBeVisible()

    await cleanLunarBase(emptyBase.id)
  })

  test('Missão esgotada aparece nos resultados sem opção de reserva', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-SOLD01',
      rocket: 'Falcon Heavy',
      baseId: 'selene',
      departureDate: '2028-10-10',
      returnDate: '2028-10-17',
      price: 1300.00,
    }
    const reservationId = randomUUID()
    const seats: Ticket['seat'][] = ['A1', 'A2', 'B1', 'B2']

    await cleanAndInsertMission(mission)
    await insertReservation({
      id: reservationId,
      missionId: mission.id,
      reservationCode: 'SOLD01',
      contactEmail: 'soldout@lunarpass.dev',
      totalPrice: 5200.00,
      status: 'confirmed',
    })
    await insertTickets(
      seats.map((seat, index) => ({
        id: randomUUID(),
        reservationId,
        missionId: mission.id,
        seat,
        fullName: `Passageiro ${index + 1}`,
        document: `PASS000${index + 1}`,
      }))
    )

    await app.store.homePage.goto()
    await app.store.homePage.searchMissions(['Base Lunar Selene'])

    await expect(app.store.missionsPage.missionSoldOutBadge(mission.id)).toHaveText('Esgotado')
    await expect(app.store.missionsPage.missionReserveLink(mission.id)).toHaveCount(0)
  })
})
