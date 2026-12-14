import { test, expect } from '../../support'
import { Mission } from '../../support/types'
import { cleanMission, cleanAndInsertMission } from '../../support/db'

test.beforeEach(async ({ app }) => {
  await app.mission.loginPage.goToLogin()
  await app.mission.loginPage.login('buzz@lunarpass.dev', 'pwd123')
})

test('Deve cadastrar uma nova missao', async ({ app }) => {
  const mission: Mission = {
    id: 'LP-NEW01',
    rocket: 'Starship',
    baseId: 'aurora',
    departureDate: '2028-12-23',
    returnDate: '2028-12-30',
    price: 1000.00
  }

  await cleanMission(mission)

  await app.mission.dashPage.addButton.click()
  await expect(app.mission.registerPage.title).toBeVisible()
  await app.mission.registerPage.submit(mission)
  await expect(app.toast.message).toContainText('A nova missão foi adicionada ao catálogo e já está disponível para reservas.')
})

test('Nao deve cadastrar com codigo de missao incorreto', async ({ app }) => {
  const mission: Mission = {
    id: 'VTDUP01',
    rocket: 'Starship',
    baseId: 'aurora',
    departureDate: '2028-12-23',
    returnDate: '2028-12-30',
    price: 1000.00
  }

  await app.mission.dashPage.addButton.click()
  await expect(app.mission.registerPage.title).toBeVisible()
  await app.mission.registerPage.submit(mission)
  await expect(app.mission.registerPage.erromsg).toHaveText('Use o formato LP-0000')
})

test('Nao deve cadastrar com codigo duplicado', async ({ app }) => {
  const mission: Mission = {
    id: 'LP-DUP01',
    rocket: 'Starship',
    baseId: 'aurora',
    departureDate: '2028-12-23',
    returnDate: '2028-12-30',
    price: 1000.00
  }

  await cleanAndInsertMission(mission)

  await app.mission.dashPage.addButton.click()
  await expect(app.mission.registerPage.title).toBeVisible()
  await app.mission.registerPage.submit(mission)
  await expect(app.mission.registerPage.erromsg).toHaveText('Já existe uma missão com este ID.')
})
