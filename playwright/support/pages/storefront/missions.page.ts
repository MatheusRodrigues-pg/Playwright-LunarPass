import { Page, Locator } from '@playwright/test'

export class MissionsPage {
  readonly page: Page
  readonly missionCards: Locator
  readonly resultsHeading: Locator
  readonly sortSelect: Locator
  readonly baseFilterButton: Locator

  constructor(page: Page) {
    this.page = page
    this.missionCards = page.locator('[data-testid="mission-card"]')
    this.resultsHeading = page.locator('h1:has-text("missões disponíveis")')
    this.sortSelect = page.locator('#missions-sort')
    this.baseFilterButton = page.locator('#missions-base')
  }

  async goto() {
    await this.page.goto('/missions')
  }

  async getMissionCodes(): Promise<string[]> {
    const cards = await this.missionCards.all()
    const codes: string[] = []
    for (const card of cards) {
      const code = await card.getAttribute('data-mission-code')
      if (code) codes.push(code)
    }
    return codes
  }

  async getMissionBases(): Promise<string[]> {
    const cards = await this.missionCards.all()
    const bases: string[] = []
    for (const card of cards) {
      const heading = card.locator('h3')
      const text = await heading.textContent()
      if (text) bases.push(text.trim())
    }
    return bases
  }

  async getDepartureDates(): Promise<string[]> {
    const cards = await this.missionCards.all()
    const dates: string[] = []
    for (const card of cards) {
      const dateEl = card.locator('[data-testid="departure-date"]')
      const text = await dateEl.textContent()
      if (text) dates.push(text.trim())
    }
    return dates
  }

  async getResultsCount(): Promise<number> {
    const text = await this.resultsHeading.textContent()
    const match = text?.match(/(\d+)\s*missões disponíveis/)
    return match ? parseInt(match[1], 10) : 0
  }
}