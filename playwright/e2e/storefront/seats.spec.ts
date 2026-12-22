import { randomUUID } from 'node:crypto'
import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanAndInsertMission, insertReservation, insertTickets } from '../../support/db'

test.describe('Mapa de Assentos', () => {
  test('Impedir o avanço sem seleção mínima de assentos', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-SEAT01',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-09-10',
      returnDate: '2028-09-17',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)

    await expect(app.store.seatsPage.continueButton).toBeDisabled()
    await expect(app.store.seatsPage.selectionStatus).toHaveText('Nenhum assento selecionado.')
  })

  test('Avançar com seleção máxima de assentos permitida', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-SEAT02',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-09-20',
      returnDate: '2028-09-27',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1', 'A2', 'B1', 'B2'])

    await expect(app.store.seatsPage.summaryTotalPrice).toHaveText('USD 3,600.00')

    await app.store.seatsPage.continue()

    await expect(app.store.seatsPage.passengersHeading).toBeVisible()
  })

  test('Tentar selecionar assento já ocupado', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-SEAT03',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-09-30',
      returnDate: '2028-10-07',
      price: 1000.00,
    }
    const reservationId = randomUUID()

    await cleanAndInsertMission(mission)
    await insertReservation({
      id: reservationId,
      missionId: mission.id,
      reservationCode: 'SEAT03',
      contactEmail: 'seat03@lunarpass.dev',
      totalPrice: 1000.00,
      status: 'confirmed',
    })
    await insertTickets([
      {
        id: randomUUID(),
        reservationId,
        missionId: mission.id,
        seat: 'A1',
        fullName: 'Passageiro Ocupado',
        document: 'PASS0001',
      },
    ])

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.trySelectOccupiedSeat('A1')

    await expect(app.store.seatsPage.seatButton('A1')).toHaveAttribute('aria-label', /Ocupado/)
    await expect(app.store.seatsPage.occupiedSeatAlert).toHaveText(
      'O assento A1 já está ocupado. Escolha outro.'
    )
  })
})
