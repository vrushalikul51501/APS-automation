import { test, expect } from '@playwright/test';

test.describe('Search functionality', () => {

  test('KT', async ({ page }) => {
  await page.goto('https://warner.stage.aboveproperty.com/#/login');
  setTimeout(async () => {
    await page.reload();
  }, 15000);
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).fill('vrushali.kulkarni@bourne-leisure.co.uk');
  await page.getByRole('textbox', { name: 'Email Address' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Jamesbond007');
  await page.getByRole('button').first().click();
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('link', { name: 'Call Center' }).click();
  await page.getByRole('link', { name: 'Start a Call' }).click();
  await page.waitForTimeout(30000);
  await page.getByRole('button',{name: 'New Booking' }).click();
 
  //await page.getByPlaceholder('Enter a Location').click();
   await page.getByRole('combobox', { name: 'Enter a Location' }).click();
     await page.getByRole('combobox',{ name: 'Enter a Location' }).fill('WASW');
 
   //await page.getByRole('option', { name: 'Warner Leisure Hotels - Ashworth Valley' }).click();
   //await page.locator("//div[contains(@class,'home-content__search-item-label'))]").click();
  await page.locator('.tt-suggestion').filter({ hasText: 'Sinah Warren' }).click();
await page.getByRole('textbox', { name: 'Enter Date' }).click();//calenter
 let target = 'September';

for (let i = 0; i < 12; i++) 
  {
    let current = await page.locator("//div[contains(@class,'ember-power-calendar-nav-title')]").textContent();
  //current = current.trim() || '';
  if (current.includes(target)) break;
  await page.getByRole('button', { name: 'Next month' }).click();
  await page.waitForTimeout(6000);
}
 await page.waitForTimeout(30000);

});



});
