import { Page, Locator } from '@playwright/test'

export class SeatsPage {
  readonly page: Page
  readonly continueButton: Locator
  readonly selectionStatus: Locator
  readonly summaryTotalPrice: Locator
  readonly summary: Locator
  readonly passengersHeading: Locator
  readonly occupiedSeatAlert: Locator

  constructor(page: Page) {
    this.page = page
    this.continueButton = page.getByRole('button', { name: 'Continuar' })
    this.selectionStatus = page
      .getByRole('paragraph')
      .filter({ hasText: /^(Nenhum assento selecionado\.|\d+ de 4 assentos selecionados:)/ })
    this.summaryTotalPrice = page.getByTestId('summary-total-price')
    this.summary = page.getByRole('complementary')
    this.passengersHeading = page.getByRole('heading', { name: 'Cadastre os passageiros' })
    this.occupiedSeatAlert = page.getByRole('alert')
  }

  async goto(missionId: string) {
    await this.page.goto(`/booking/${missionId}`)
  }

  seatButton(seat: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^Assento ${seat},`) })
  }

  async selectSeats(seats: string[]) {
    for (const seat of seats) {
      await this.seatButton(seat).click()
    }
  }

  async trySelectOccupiedSeat(seat: string) {
    await this.page
      .getByRole('button', { name: new RegExp(`^Assento ${seat}, Ocupado`) })
      .click({ force: true })
  }

  async continue() {
    await this.continueButton.click()
  }
}
