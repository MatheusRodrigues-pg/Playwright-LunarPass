import { randomUUID } from 'node:crypto'
import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanAndInsertMission, insertReservation, insertTickets } from '../../support/db'

test.describe('Pagamento e Emissão do Ticket', () => {
  test('Emissão de tickets com sucesso após pagamento aprovado | Visa', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAY01',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-06-10',
      returnDate: '2028-06-17',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Neil Armstrong', 'NASA001')

    await app.store.bookingPage.submitPayment({
      email: 'neil@lunarpass.dev',
      cardName: 'NEIL ARMSTRONG',
      cardNumber: '4242424242424242',
      expiry: '12/29',
      cvv: '123',
    })

    await expect(app.store.bookingPage.confirmationHeading).toBeVisible()
    await expect(app.store.bookingPage.reservationCode).toHaveText(/^[A-Z0-9]{6}$/)
    await expect(app.store.bookingPage.reservationTickets).toHaveCount(1)
    await expect(app.store.bookingPage.reservationTickets.first()).toContainText('Neil Armstrong')
    await expect(app.store.bookingPage.reservationTickets.first()).toContainText('NASA001 · Passagem A1')
    await expect(app.store.bookingPage.simulationNotice).toHaveText(
      'Pagamento aprovado. · Visa · nenhuma cobrança foi feita'
    )
  })

  test('Emissão de tickets com sucesso após pagamento aprovado | Mastercard', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAY04',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-06-12',
      returnDate: '2028-06-19',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Buzz Aldrin', 'NASA002')

    await app.store.bookingPage.submitPayment({
      email: 'buzz@lunarpass.dev',
      cardName: 'BUZZ ALDRIN',
      cardNumber: '5555555555554444',
      expiry: '12/29',
      cvv: '123',
    })

    await expect(app.store.bookingPage.confirmationHeading).toBeVisible()
    await expect(app.store.bookingPage.reservationCode).toHaveText(/^[A-Z0-9]{6}$/)
    await expect(app.store.bookingPage.reservationTickets).toHaveCount(1)
    await expect(app.store.bookingPage.reservationTickets.first()).toContainText('Buzz Aldrin')
    await expect(app.store.bookingPage.reservationTickets.first()).toContainText('NASA002 · Passagem A1')
    await expect(app.store.bookingPage.simulationNotice).toHaveText(
      'Pagamento aprovado. · Mastercard · nenhuma cobrança foi feita'
    )
  })

  test('Emissão de tickets com sucesso após pagamento aprovado | American Express', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAY05',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-06-14',
      returnDate: '2028-06-21',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Michael Collins', 'NASA003')

    await app.store.bookingPage.submitPayment({
      email: 'michael@lunarpass.dev',
      cardName: 'MICHAEL COLLINS',
      cardNumber: '378282246310005',
      expiry: '12/29',
      cvv: '1234',
    })

    await expect(app.store.bookingPage.confirmationHeading).toBeVisible()
    await expect(app.store.bookingPage.reservationCode).toHaveText(/^[A-Z0-9]{6}$/)
    await expect(app.store.bookingPage.reservationTickets).toHaveCount(1)
    await expect(app.store.bookingPage.reservationTickets.first()).toContainText('Michael Collins')
    await expect(app.store.bookingPage.reservationTickets.first()).toContainText('NASA003 · Passagem A1')
    await expect(app.store.bookingPage.simulationNotice).toHaveText(
      'Pagamento aprovado. · American Express · nenhuma cobrança foi feita'
    )
  })

  test('Manter dados na tela quando o pagamento é recusado', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAY02',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-06-20',
      returnDate: '2028-06-27',
      price: 1000.00,
    }

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Neil Armstrong', 'NASA001')

    await app.store.bookingPage.submitPayment({
      email: 'neil@lunarpass.dev',
      cardName: 'NEIL ARMSTRONG',
      cardNumber: '4111111111111112',
      expiry: '12/29',
      cvv: '123',
    })

    await expect(app.store.bookingPage.errorAlert).toContainText('Dados do cartão incorretos.')
    await expect(app.store.bookingPage.paymentHeading).toBeVisible()
    await expect(app.store.bookingPage.emailInput).toHaveValue('neil@lunarpass.dev')
    await expect(app.store.bookingPage.cardNameInput).toHaveValue('NEIL ARMSTRONG')
    await expect(app.store.bookingPage.cardNumberInput).toHaveValue('4111 1111 1111 1112')
    await expect(app.store.bookingPage.expiryInput).toHaveValue('12/29')
    await expect(app.store.bookingPage.cvvInput).toHaveValue('123')
  })

  test('Bloqueio da reserva por concorrência de assentos no momento do processamento', async ({ app }) => {
    const mission: Mission = {
      id: 'LP-PAY03',
      rocket: 'Starship',
      baseId: 'alpha',
      departureDate: '2028-06-30',
      returnDate: '2028-07-07',
      price: 1000.00,
    }
    const reservationId = randomUUID()

    await cleanAndInsertMission(mission)

    await app.store.seatsPage.goto(mission.id)
    await app.store.seatsPage.selectSeats(['A1'])
    await app.store.seatsPage.continue()
    await app.store.bookingPage.submitPassenger('Neil Armstrong', 'NASA001')

    await insertReservation({
      id: reservationId,
      missionId: mission.id,
      reservationCode: 'CONC03',
      contactEmail: 'other@lunarpass.dev',
      totalPrice: 1000.00,
      status: 'confirmed',
    })
    await insertTickets([
      {
        id: randomUUID(),
        reservationId,
        missionId: mission.id,
        seat: 'A1',
        fullName: 'Outro Viajante',
        document: 'OTHER01',
      },
    ])

    await app.store.bookingPage.submitPayment({
      email: 'neil@lunarpass.dev',
      cardName: 'NEIL ARMSTRONG',
      cardNumber: '4242424242424242',
      expiry: '12/29',
      cvv: '123',
    })

    await expect(app.store.bookingPage.paymentHeading).toBeVisible()
    await expect(app.store.bookingPage.errorAlert).toContainText(
      'Um dos assentos acabou de ser reservado. Escolha outro.'
    )
  })
})
