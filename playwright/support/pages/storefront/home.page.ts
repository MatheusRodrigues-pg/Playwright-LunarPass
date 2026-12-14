import { Page, Locator } from '@playwright/test'

export class HomePage {
  readonly page: Page
  readonly slogan: Locator

  constructor(page: Page) {
    this.page = page
    this.slogan = page.getByRole('heading', { name: 'Sua viagem para a Lua começa aqui.' })
  }

  async goto() {
    await this.page.goto('/')
  }
}
