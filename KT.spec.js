import { test, expect } from '@playwright/test';

test.describe('Search functionality', () => {
  test('KT hotel booking search with future month and adults', async ({ page }) => {
    await page.goto('https://warner.stage.aboveproperty.com/#/login', { waitUntil: 'networkidle' });

    await page.getByRole('textbox', { name: 'Email Address' }).fill('vrushali.kulkarni@bourne-leisure.co.uk');
    await page.getByRole('textbox', { name: 'Password' }).fill('Jamesbond007');
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();

    await page.getByRole('link', { name: 'Call Center' }).click();
    await page.getByRole('link', { name: 'Start a Call' }).click();
    await expect(page.getByRole('button', { name: 'New Booking' })).toBeVisible({ timeout: 60000 });
    await page.getByRole('button', { name: 'New Booking' }).click();

    const locationInput = page.getByRole('combobox', { name: 'Enter a Location' });
    await locationInput.fill('WASW');
    const sinahOption = page.locator('.tt-suggestion').filter({ hasText: 'Sinah Warren' }).first();
    await expect(sinahOption).toBeVisible({ timeout: 15000 });
    await sinahOption.click();

    await page.getByRole('textbox', { name: 'Enter Date' }).click();
    const targetMonth = 'September';
    const targetYear = '2026';
    const targetMonthYear = `${targetMonth} ${targetYear}`;
    let foundMonth = false;

    for (let i = 0; i < 24; i++) {
      const titles = await page.locator("//div[contains(@class,'ember-power-calendar-nav-title')]").allTextContents();
      const normalizedTitles = titles.map((title) => title?.trim().replace(/\s+/g, ' '));
      if (normalizedTitles.some((title) => title?.includes(targetMonth) && title?.includes(targetYear))) {
        foundMonth = true;
        break;
      }
      await page.getByRole('button', { name: 'Next month' }).click();
      await page.waitForTimeout(500);
    }

    if (!foundMonth) {
      throw new Error(`Could not find calendar month ${targetMonthYear}`);
    }

    const targetDay = '18';
    const targetDateButton = page.locator(`//div[contains(@class,'ember-power-calendar') and .//div[contains(@class,'ember-power-calendar-nav-title') and normalize-space()="${targetMonthYear}"]]//button[normalize-space()="${targetDay}" and not(@disabled)]`).first();
    await expect(targetDateButton).toBeVisible({ timeout: 15000 });
    await targetDateButton.click();

    const adultsSelect = page.locator('label:has-text("Adults")').locator('..').locator('select');
    if (await adultsSelect.count()) {
      await adultsSelect.selectOption('2');
    } else {
      const adultsIncrease = page.getByRole('button', { name: '+' }).first();
      await expect(adultsIncrease).toBeVisible({ timeout: 5000 });
      await adultsIncrease.click();
    }

    const searchButton = page.getByRole('button', { name: 'Search' });
    await expect(searchButton).toBeVisible({ timeout: 15000 });
    await searchButton.click();

    await expect(page).toHaveURL(/search|booking|results/i, { timeout: 30000 });
  });
});
