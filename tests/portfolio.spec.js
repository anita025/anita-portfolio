import { test, expect } from '@playwright/test';

test('projects filter, details trap focus, and downloads resolve', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Turning ideas');
  await expect(page.locator('.project')).toHaveCount(7);
  await page.getByRole('button', { name: 'Self-developed', exact: true }).click();
  await expect(page.locator('.project')).toHaveCount(3);
  await page.getByRole('button', { name: 'Explore NEXORA CRM', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog')).toContainText('fictional records');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Explore NEXORA CRM', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Mobile apps', exact: true }).click();
  await expect(page.locator('.project')).toHaveCount(2);
  await page.getByRole('button', { name: 'Websites', exact: true }).click();
  await expect(page.locator('.project')).toHaveCount(5);
  await page.getByRole('button', { name: /All work/ }).click();
  for (const src of await page.locator('.project img').evaluateAll(images => images.map(image => image.getAttribute('src')))) {
    const response = await request.get(src); expect(response.status()).toBe(200); expect(response.headers()['content-type']).toMatch(/image/);
  }
  const resume = await request.get('/resume.pdf');
  expect((await resume.body()).subarray(0, 5).toString()).toBe('%PDF-');
  expect(errors).toEqual([]);
});

test('mobile navigation, layout widths, and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 375, 390, 600, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('h1')).toBeVisible();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.getByRole('navigation')).toBeVisible();
  await page.getByRole('navigation').getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#about')).toBeInViewport();
  expect(await page.locator('.orbit-chip').first().evaluate(element => getComputedStyle(element).animationName)).toBe('none');
});

test('section anchors and metadata are valid', async ({ page }) => {
  await page.goto('/');
  for (const href of await page.locator('a[href^="#"]').evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href')))])) {
    await expect(page.locator(href)).toHaveCount(1);
  }
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(schema['@graph'][0].name).toBe('Anita Vaghani');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /social-preview.jpg/);
});
