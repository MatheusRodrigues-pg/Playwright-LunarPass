import { Page, Locator } from '@playwright/test'

export class HomePage {
  readonly page: Page
  readonly slogan: Locator
  readonly searchButton: Locator

  constructor(page: Page) {
    this.page = page
    this.slogan = page.getByRole('heading', { name: 'Sua viagem para a Lua começa aqui.' })
    this.searchButton = page.getByRole('button', { name: 'Buscar missões' })
  }

  baseCheckbox(baseName: string): Locator {
    return this.page.getByRole('checkbox', { name: baseName })
  }

  async goto() {
    await this.page.goto('/')
  }

  async searchMissions(bases: string[] = []) {
    for (const base of bases) {
      await this.baseCheckbox(base).check()
    }
    await this.searchButton.click()
  }
}
