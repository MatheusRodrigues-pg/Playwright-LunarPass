import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanAndInsertMission } from '../../support/db'
import { birthDateForAge } from '../../support/helpers'

test.describe('Desconto automático na reserva', () => {
  test('Compra de 1 assento sem desconto', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-DISC01',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-10-01',
      returnDate: '2028-10-08',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)
    await app.store.seatsPage.goto(mission.id)

    await app.store.seatsPage.selectSeats(['A1'])

    await expect(app.store.seatsPage.summary).toContainText('Sem desconto')
    await expect(app.store.seatsPage.summaryTotalPrice).toContainText('USD\u00a01,000.00')
  })

  test('Compra de 2 assentos com 5% de desconto', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-DISC02',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-10-10',
      returnDate: '2028-10-17',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)
    await app.store.seatsPage.goto(mission.id)

    await app.store.seatsPage.selectSeats(['A1', 'A2'])

    await expect(app.store.seatsPage.summary).toContainText('5%')
    await expect(app.store.seatsPage.summaryTotalPrice).toContainText('USD\u00a01,900.00')
  })

  test('Compra de 3 assentos com 5% de desconto', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-DISC03',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-10-20',
      returnDate: '2028-10-27',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)
    await app.store.seatsPage.goto(mission.id)

    await app.store.seatsPage.selectSeats(['A1', 'A2', 'B1'])

    await expect(app.store.seatsPage.summary).toContainText('5%')
    await expect(app.store.seatsPage.summaryTotalPrice).toContainText('USD\u00a02,850.00')
  })

  test('Compra de 4 assentos com 10% de desconto', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-DISC04',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-11-01',
      returnDate: '2028-11-08',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)
    await app.store.seatsPage.goto(mission.id)

    await app.store.seatsPage.selectSeats(['A1', 'A2', 'B1', 'B2'])

    await expect(app.store.seatsPage.summary).toContainText('10%')
    await expect(app.store.seatsPage.summaryTotalPrice).toContainText('USD\u00a03,600.00')
  })

  test('Desconto recalculado ao desmarcar um assento', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-DISC05',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-11-10',
      returnDate: '2028-11-17',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)
    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1', 'A2', 'B1', 'B2'])

    await app.store.seatsPage.seatButton('B2').click()

    await expect(app.store.seatsPage.summary).toContainText('5%')
    await expect(app.store.seatsPage.summaryTotalPrice).toContainText('USD\u00a02,850.00')
  })

  test('Finalização do pagamento com desconto aplicado', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-DISC06',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-11-20',
      returnDate: '2028-11-27',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)
    await app.services.payment.mockStripePayment({
      status: 'approved',
      message: 'Pagamento aprovado.',
      brand: 'Visa',
      paymentId: 'pi_3Un8lPAVOZNEmjJm05Yp7Nmt',
    })

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1', 'A2', 'B1', 'B2'])
    await app.store.seatsPage.continue()

    await app.store.bookingPage.submitPassengers([
      { fullName: 'Neil Armstrong', passport: 'NASA001', birthDate: birthDateForAge(25) },
      { fullName: 'Buzz Aldrin', passport: 'NASA002', birthDate: birthDateForAge(25) },
      { fullName: 'Michael Collins', passport: 'NASA003', birthDate: birthDateForAge(25) },
      { fullName: 'John Glenn', passport: 'NASA004', birthDate: birthDateForAge(25) },
    ])

    await app.store.bookingPage.submitPayment({
      email: 'neil@lunarpass.dev',
      cardName: 'NEIL ARMSTRONG',
      cardNumber: '4242424242424242',
      expiry: '12/29',
      cvv: '123',
    })

    await expect(app.store.bookingPage.confirmationHeading).toBeVisible()
    await expect(app.store.bookingPage.reservationTotalPrice).toContainText('USD\u00a03,600.00')
  })
})
