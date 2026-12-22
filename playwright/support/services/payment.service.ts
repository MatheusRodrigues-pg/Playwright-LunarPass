import { Page } from '@playwright/test'
import { StripePaymentResponse } from '../types'

export class PaymentService {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async mockStripePayment(response: StripePaymentResponse) {
    await this.page.route('**/functions/v1/stripe-payment', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      })
    })
  }
}
