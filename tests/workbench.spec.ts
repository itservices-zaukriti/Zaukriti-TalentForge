import { expect, test } from '@playwright/test'

test.skip(Boolean(process.env.ZAUKRITI_TEST_BASE_URL), 'The design workbench ships only in local preview builds.')

test('role review, evidence capture, conversation, and feedback', async ({ page }, info) => {
  await page.goto('/design-system-preview')
  const workbench = page.locator('.zd-workbench')
  await expect(workbench).toBeVisible()
  for (const name of ['VuHalo', 'PhalaVista', 'GaaLume', 'Zaukriti OS', 'YuFern']) {
    await page.getByLabel('Product', { exact: true }).selectOption({ label: name })
    await expect(page.getByRole('heading', { name: name + ' review dashboard' })).toBeVisible()
  }

  await page.getByRole('button', { name: 'Request review' }).click()
  await expect(page.getByText('In review', { exact: true }).last()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Review approval' })).toHaveCount(0)
  await page.getByLabel('Role', { exact: true }).selectOption('reviewer')
  await page.getByRole('button', { name: 'Review approval' }).click()
  await expect(page.getByRole('dialog', { name: 'Approve this example?' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('button', { name: 'Review approval' }).click()
  await page.getByRole('button', { name: 'Approve example' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Example approval recorded' })).toBeVisible()
  await expect(page.locator('[aria-current="step"]')).toContainText('Approved')

  await page.getByLabel('Search records').fill('missing')
  await expect(page.getByText('No records match this view')).toBeVisible()
  await page.getByLabel('Search records').clear()
  await page.getByLabel('Preview data state').selectOption('error')
  await expect(workbench.getByRole('alert')).toContainText('could not load')
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.getByRole('table')).toBeVisible()

  await page.getByLabel('Document', { exact: true }).setInputFiles({
    name: 'example.txt', mimeType: 'text/plain', buffer: Buffer.from('Synthetic evidence'),
  })
  await expect(page.getByText('example.txt')).toBeVisible()
  for (const option of ['ocr', 'voice', 'video']) {
    await page.getByLabel('Capture mode').selectOption(option)
    await expect(page.locator('input[type=file]')).toHaveAttribute('accept', new RegExp(option === 'ocr' ? 'image' : option === 'voice' ? 'audio' : 'video'))
  }
  await page.locator('input[type=file]').setInputFiles({ name: 'invalid.txt', mimeType: 'text/plain', buffer: Buffer.from('Synthetic') })
  await expect(workbench.getByRole('alert')).toContainText('supported file type')

  await page.getByRole('textbox', { name: 'Message' }).fill('طلب مراجعة')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByRole('log')).toContainText('طلب مراجعة')
  await page.getByRole('button', { name: 'Dark theme' }).click()
  await expect(workbench).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Right-to-left layout' }).click()
  await expect(workbench).toHaveAttribute('dir', 'rtl')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(2)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  const path = info.outputPath('workbench-dark-rtl.png')
  await page.screenshot({ path, fullPage: true, animations: 'disabled' })
  await info.attach('workbench-dark-rtl', { path, contentType: 'image/png' })
})
