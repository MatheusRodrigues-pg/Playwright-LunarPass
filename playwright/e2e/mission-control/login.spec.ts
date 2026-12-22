import { test, expect } from '../../support'

test.beforeEach(async ({ app }) => {
  await app.mission.loginPage.goToLogin()
})

test('Deve autenticar no controle de missoes', async ({ app }) => {
  await app.mission.loginPage.login('buzz@lunarpass.dev', 'pwd123')

  await expect(app.mission.navbar.logout).toBeVisible({ timeout: 10_000 })
})

test('Nao deve autenticar com senha incorreta', async ({ app }) => {
  await app.mission.loginPage.login('buzz@lunarpass.dev', 'abc123')

  await app.mission.loginPage.validationAlert('E-mail ou senha inválidos.')
})

test('Nao deve autenticar com email incorreto', async ({ app }) => {
  await app.mission.loginPage.login('b404@lunarpass.dev', 'pwd123')

  await app.mission.loginPage.validationAlert('E-mail ou senha inválidos.')
})

test('Nao deve autenticar sem email', async ({ app }) => {
  await app.mission.loginPage.login('', 'pwd123')

  await app.mission.loginPage.validationAlert('Informe um e-mail válido')
})

test('Nao deve autenticar sem senha', async ({ app }) => {
  await app.mission.loginPage.login('buzz@lunarpass.dev', '')

  await app.mission.loginPage.validationAlert('Informe a senha')
})

test('não deve autenticar quando não informo email e nem senha', async ({ app }) => {
  await app.mission.loginPage.login('', '')

  await app.mission.loginPage.validationAlert('Informe um e-mail válido')
})
