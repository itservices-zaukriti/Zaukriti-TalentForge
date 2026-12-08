import { expect, test, type Page, type TestInfo } from '@playwright/test'

const routes = [
  '/', '/vision', '/yufern', '/vuhalo', '/phalavista', '/gaalume', '/os', '/zaukriti-os',
  '/enterprise-ai', '/research', '/leadership', '/partnerships', '/demo',
  '/pilot', '/careers', '/contact', '/privacy', '/terms', '/trust',
]

async function screenshot(page: Page, info: TestInfo, filename: string) {
  await info.attach(filename, { path: await screenshotPath(page, info, filename), contentType: 'image/png' })
}

async function screenshotPath(page: Page, info: TestInfo, filename: string) {
  const path = info.outputPath(filename + '.png')
  await page.screenshot({ path, animations: 'disabled' })
  return path
}

test('public pages render linked assets and fit the viewport', async ({ page }, info) => {
  test.setTimeout(85000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const failed: string[] = []
  page.on('response', response => {
    const resource = response.request().resourceType()
    if (['stylesheet', 'script', 'image', 'font'].includes(resource) && response.status() >= 400) {
      failed.push(`${response.status()} ${response.url()}`)
    }
  })
  for (const route of routes) {
    const response = await page.goto(route)
    expect(response?.status(), route).toBe(200)
    await expect(page.locator('h1'), route).toHaveCount(1)
    await expect(page.locator('h1'), route).toBeVisible()
    if (route === '/zaukriti-os') await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://zaukriti.ai/os')
    await expect(page.locator('.site-header .wordmark img'), route).toHaveJSProperty('complete', true)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, route).toBeLessThanOrEqual(2)
    if (['/', '/phalavista', '/trust'].includes(route)) {
      await screenshot(page, info, route === '/' ? 'homepage' : route.slice(1))
    }
  }
  expect(failed).toEqual([])
})

test('cinematic story navigation and native fallbacks', async ({ page }, info) => {
  await page.goto('/')
  const root = page.locator('[data-cinematic]')
  const rail = page.getByRole('list', { name: 'Flagship product stories' })
  if (info.project.name === 'mobile') {
    await expect(root).not.toHaveAttribute('data-smooth-scroll', 'active')
    const menu = page.getByRole('button', { name: 'Open menu' })
    await expect(menu).toBeInViewport()
    await menu.click()
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible()
    await page.getByRole('button', { name: 'Close menu' }).click()
    await expect(rail).toHaveCSS('grid-auto-flow', 'row')
  } else {
    await expect(root).toHaveAttribute('data-smooth-scroll', 'active')
    const next = page.getByRole('button', { name: 'Next product story' })
    await next.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText('2 of 4')).toBeVisible()
    await expect.poll(() => rail.evaluate(element => element.scrollLeft)).toBeGreaterThan(0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(root).not.toHaveAttribute('data-smooth-scroll', 'active')
  }
  await expect(rail.getByRole('link')).toHaveCount(4)
  await expect(rail.getByRole('link', { name: /Zaukriti.VuHalo/ })).toHaveAttribute('href', '/vuhalo#storyboard')
  await rail.scrollIntoViewIfNeeded()
  await screenshot(page, info, 'product-stories')
  await page.goto('/os')
  const disclosure = page.locator('summary').filter({ hasText: 'Human authorization' })
  await disclosure.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Review, approval, auditability and accountability are architectural concerns.')).toBeVisible()
  await screenshot(page, info, 'os-architecture-reveal')
})

test('enquiry form opens a draft confirmation with synthetic data', async ({ page }) => {
  await page.goto('/demo')
  await page.getByRole('textbox', { name: 'Full name' }).fill('Website QA')
  await page.getByRole('textbox', { name: 'Email' }).fill('qa@example.invalid')
  await page.getByRole('textbox', { name: 'What would you like to explore?' }).fill('Synthetic workflow verification.')
  await page.getByRole('checkbox', { name: /I agree/ }).check()
  await page.getByRole('button', { name: 'Request a private conversation' }).click()
  await expect(page.getByRole('status')).toContainText('Review and send the draft in your email app.')
  await expect(page.getByRole('link', { name: 'hello@zaukriti.ai' }).first()).toHaveAttribute('href', 'mailto:hello@zaukriti.ai')
})

test('trust centre scopes claims and links to every product profile', async ({ page }, info) => {
  await page.goto('/trust')
  await expect(page.getByRole('heading', { name: 'Enterprise Trust Centre' })).toBeVisible()
  await expect(page.getByText('Independent certification', { exact: true })).toBeVisible()
  await expect(page.getByText('Verified standards conformance', { exact: true })).toBeVisible()
  const directory = page.locator('.trust-directory')
  for (const [product, url] of [['YuFern', '/yufern'], ['VuHalo', '/vuhalo'], ['PhalaVista', '/phalavista'], ['GaaLume', '/gaalume'], ['Zaukriti OS', '/os']]) {
    await expect(directory.getByRole('link', { name: new RegExp(product) })).toHaveAttribute('href', url + '#standards')
  }
  await directory.getByRole('link', { name: /VuHalo/ }).click()
  await expect(page).toHaveURL(/\/vuhalo#standards$/)
  const section = page.locator('#standards')
  await expect(section.getByRole('heading', { name: 'Verified test scope' })).toBeVisible()
  await section.getByText('Standards and versions', { exact: true }).focus()
  await page.keyboard.press('Enter')
  await expect(section.getByRole('link', { name: /HL7 FHIR R4/ })).toBeVisible()
  await expect(section.getByRole('link', { name: /X12N 5010/ })).toBeVisible()
  await page.goto('/os#standards')
  await expect(page.getByRole('heading', { name: 'Governance & architecture' })).toBeVisible()
  await screenshot(page, info, 'os-governance')
})
