import { test, expect } from '../../support'

test('Deve validar o titulo na aba do navegador', async ({ app, page }) => {
  await app.store.homePage.goto()

  await expect(page).toHaveTitle(/Lunar Pass/)
})

test('deve exibir o slogan na home page', async ({ app }) => {
  await app.store.homePage.goto()

  await expect(app.store.homePage.slogan).toBeVisible()
})
