import { Page, Locator } from '@playwright/test'

export class MissionsPage {
  readonly page: Page
  readonly missionCards: Locator
  readonly resultsHeading: Locator
  readonly activeFilterSummary: Locator
  readonly sortSelect: Locator
  readonly baseFilterButton: Locator
  readonly emptyStateMessage: Locator
  readonly clearFiltersLink: Locator

  constructor(page: Page) {
    this.page = page
    this.missionCards = page.getByTestId('mission-card')
    this.resultsHeading = page.getByRole('heading', { level: 1 })
    this.activeFilterSummary = page.getByRole('paragraph').filter({ hasText: /^Base / })
    this.sortSelect = page.getByLabel('Ordenar por')
    this.baseFilterButton = page.getByRole('button', { name: 'Bases lunares' })
    this.emptyStateMessage = page.getByTestId('missions-empty-state')
    this.clearFiltersLink = page.getByRole('link', { name: 'Ver todas as janelas' })
  }

  async goto() {
    await this.page.goto('/missions')
  }

  missionCard(missionId: string): Locator {
    return this.missionCards.filter({
      has: this.page.getByTestId('mission-code').filter({ hasText: new RegExp(`^${missionId}$`) }),
    })
  }

  nonMatchingBaseCards(baseName: string): Locator {
    return this.missionCards.filter({
      hasNot: this.page.getByRole('heading', { level: 3, name: baseName, exact: true }),
    })
  }

  missionBase(missionId: string): Locator {
    return this.missionCard(missionId).getByRole('heading', { level: 3 })
  }

  missionSoldOutBadge(missionId: string): Locator {
    return this.missionCard(missionId).getByTestId('mission-sold-out')
  }

  missionReserveLink(missionId: string): Locator {
    return this.missionCard(missionId).getByRole('link', { name: 'Reservar' })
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
      const heading = card.getByRole('heading', { level: 3 })
      const text = await heading.textContent()
      if (text) bases.push(text.trim())
    }
    return bases
  }

  async getDepartureDates(): Promise<string[]> {
    const cards = await this.missionCards.all()
    const dates: string[] = []
    for (const card of cards) {
      const dateEl = card.getByTestId('departure-date')
      const text = await dateEl.textContent()
      if (text) dates.push(text.trim())
    }
    return dates
  }

  async getResultsCount(): Promise<number> {
    const text = await this.resultsHeading.textContent()
    const match = text?.match(/(\d+)\s*miss(?:ão|ões) disponíve(?:l|is)/)
    return match ? parseInt(match[1], 10) : 0
  }
}