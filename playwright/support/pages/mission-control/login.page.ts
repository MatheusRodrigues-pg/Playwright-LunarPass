import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page
  readonly login_alert: Locator

  constructor(page: Page){
    this.page = page
    this.login_alert = page.locator('p[role=alert]')
  }

  async goToLogin(){
    await this.page.goto("/mission-control/login");

    const title = this.page.getByRole("heading", { name: "Mission Control" });
    await expect(title).toBeVisible();
  }

  async login(email: string, password: string){
    await this.page.getByPlaceholder('Informe seu email').fill(email)
    await this.page.getByPlaceholder('Sua senha secreta').fill(password)
    await this.page.getByRole('button', {name: 'Entrar'}).click()
  }

  async validationAlert(text: string){
    await expect(this.login_alert).toHaveText(text)
  }
}
