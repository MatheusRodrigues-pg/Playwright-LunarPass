import { Page, Locator } from '@playwright/test'

export interface PaymentData {
  email: string
  cardName: string
  cardNumber: string
  expiry: string
  cvv: string
}

export class BookingPage {
  readonly page: Page
  readonly passengersHeading: Locator
  readonly fullNameInput: Locator
  readonly passportInput: Locator
  readonly goToPaymentButton: Locator
  readonly paymentHeading: Locator
  readonly emailInput: Locator
  readonly cardNameInput: Locator
  readonly cardNumberInput: Locator
  readonly expiryInput: Locator
  readonly cvvInput: Locator
  readonly payButton: Locator
  readonly errorAlert: Locator
  readonly confirmationHeading: Locator
  readonly reservationCode: Locator
  readonly reservationTickets: Locator
  readonly simulationNotice: Locator

  constructor(page: Page) {
    this.page = page
    this.passengersHeading = page.getByRole('heading', { name: 'Cadastre os passageiros' })
    this.fullNameInput = page.getByLabel('Nome completo')
    this.passportInput = page.getByLabel('Passaporte')
    this.goToPaymentButton = page.getByRole('button', { name: 'Ir para pagamento' })
    this.paymentHeading = page.getByRole('heading', { name: 'Pagamento' })
    this.emailInput = page.getByLabel('E-mail de contato')
    this.cardNameInput = page.getByLabel('Nome no cartão')
    this.cardNumberInput = page.getByLabel('Número do cartão')
    this.expiryInput = page.getByLabel('Validade')
    this.cvvInput = page.getByLabel('CVV')
    this.payButton = page.getByRole('button', { name: 'Pagar e reservar' })
    this.errorAlert = page.getByRole('alert')
    this.confirmationHeading = page.getByRole('heading', { name: 'Sua reserva está confirmada.' })
    this.reservationCode = page.getByTestId('reservation-code')
    this.reservationTickets = page.getByTestId('reservation-ticket')
    this.simulationNotice = page.getByRole('paragraph').filter({ hasText: 'nenhuma cobrança foi feita' })
  }

  async submitPassenger(fullName: string, passport: string) {
    await this.fullNameInput.fill(fullName)
    await this.passportInput.fill(passport)
    await this.goToPaymentButton.click()
  }

  async submitPayment(payment: PaymentData) {
    await this.emailInput.fill(payment.email)
    await this.cardNameInput.fill(payment.cardName)
    await this.cardNumberInput.fill(payment.cardNumber)
    await this.expiryInput.fill(payment.expiry)
    await this.cvvInput.fill(payment.cvv)
    await this.payButton.click()
  }
}
