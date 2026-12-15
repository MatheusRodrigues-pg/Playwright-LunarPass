import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanAndInsertMission } from '../../support/db'

test.describe('Passageiros', () => {
  test('Aceitar nome com 3 caracteres e passaporte com 5 caracteres (mínimos válidos)', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAX01',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-08-01',
      returnDate: '2028-08-08',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Ana', 'AB123')

    await expect(app.store.bookingPage.paymentHeading).toBeVisible()
  })

  test('Aceitar nome com 120 caracteres e passaporte com 30 caracteres (máximos válidos)', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAX02',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-08-02',
      returnDate: '2028-08-09',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('A'.repeat(120), 'P'.repeat(30))

    await expect(app.store.bookingPage.paymentHeading).toBeVisible()
  })

  test('Recusar nome com 2 caracteres (abaixo do limite mínimo)', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAX03',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-08-03',
      returnDate: '2028-08-10',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Ab', 'PASS12345678901')

    await expect(app.store.bookingPage.errorAlert).toHaveText(
      'O nome deve ter pelo menos 3 caracteres'
    )
    await expect(app.store.bookingPage.fullNameInput).toBeFocused()
  })

  test('Recusar nome com 121 caracteres (acima do limite máximo)', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAX04',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-08-04',
      returnDate: '2028-08-11',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('A'.repeat(121), 'PASS12345678901')

    await expect(app.store.bookingPage.errorAlert).toHaveText(
      'O nome deve ter no máximo 120 caracteres'
    )
    await expect(app.store.bookingPage.fullNameInput).toBeFocused()
  })

  test('Recusar passaporte com 4 caracteres (abaixo do limite mínimo)', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAX05',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-08-05',
      returnDate: '2028-08-12',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('A'.repeat(30), 'AB12')

    await expect(app.store.bookingPage.errorAlert).toHaveText(
      'O passaporte deve ter pelo menos 5 caracteres'
    )
    await expect(app.store.bookingPage.passportInput).toBeFocused()
  })

  test('Recusar passaporte com 31 caracteres (acima do limite máximo)', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAX06',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-08-06',
      returnDate: '2028-08-13',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('A'.repeat(30), 'P'.repeat(31))

    await expect(app.store.bookingPage.errorAlert).toHaveText(
      'O passaporte deve ter no máximo 30 caracteres'
    )
    await expect(app.store.bookingPage.passportInput).toBeFocused()
  })
})
