import { expect, test } from '@playwright/test'

test('la portada muestra el nombre como título principal', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1, name: 'Germán Bermudez' })).toBeVisible()
})
