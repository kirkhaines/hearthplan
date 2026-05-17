import { expect, test } from '@playwright/test'

test('renders shell navigation and settings links', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('link', { name: 'HearthPlan' })).toBeVisible()
  await expect(page.getByText('WIP')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Tasks' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Calendar' })).toBeVisible()

  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.getByRole('menuitem', { name: 'Help' })).toBeVisible()
  await expect(page.getByRole('menuitem', { name: 'About' })).toBeVisible()
  await expect(page.getByRole('menuitem', { name: 'Licensing' })).toBeVisible()
})
