const{test,expect} = require('@playwright/test');

test ('APS Login',async({page}) => {
    test.setTimeout(60000);
        const email = "vrushali.kulkarni@bourne-leisure.co.uk";
        const password = "Jamesbond007";
        //calendar 
        const month = 'December';
        const year = '2026';
        const date = '4';
        const RoomGrade= 'Standard Room, Twin, Shower, Lift Access';
    await page.goto('https://warner.stage.aboveproperty.com/v2/#/login');
    await page.locator('#email').fill(email);
    await page.locator('#password').fill(password);
    await page.locator('.login__actions').click();
    await page.getByRole('combobox', { name: 'Search' }).click();
    await page.getByRole('combobox', { name: 'Search' }).fill('WASW');
    await page.waitForTimeout(5000);
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByRole('listitem', { name: 'Front Desk' }).getByLabel('Toggle Menu Item').click();
    await page.getByRole('link', { name: 'Call Center' }).click();
    await page.locator('#newBooking').click();
    await page.locator('#arrivalDate').click();//calenter
    await page.getByLabel('Change Month').selectOption(month);
    await page.getByLabel('Change Year').selectOption(year);
    await page.getByRole('gridcell', { name: date, exact: true }).click();
    await page.locator('#searchParamsNights').selectOption('3 Nights');
    await page.locator('#searchParamsSearch').click();
    let index; 
    for(let i=0; i<10; i++)
    {
    const roomGrade = await page.locator('tr.available-rates-row >> div.available-rate__rate-amount--total').nth(i).textContent();
    await page.mouse.wheel(0,100);
    
    if(roomGrade.trim() === RoomGrade){
        await page.locator('tr.available-rates-row >> div.available-rate__rate-amount--total').nth(i).click();
        
        break;
    }
    index=i;
    }
    //await page.waitForTimeout(10000);
    await page.locator('tr.available-rates-row >> div.available-rate__rate-amount--total').nth(index).click();
    await page.waitForTimeout(10000);
    // Try full page scroll
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByRole('combobox', { name: 'Search for a profile member...' }).click();
    await page.getByRole('combobox', { name: 'Search for a profile member...' }).fill('Vrushali');
    await page.getByRole('listbox', { id: 'tt-6b83f7a0-5f49-6321-3b4b-a7975863fa18'}).press('Enter');
   // await page.waitForSelector('#guestsPanelFirstName-0').isnotnull();
    await page.waitForTimeout(5000);
    //await page.getByRole('listbox').getByRole('option', { name: 'Vrushali' }).click();
    //await page.expect(page.getByRole('listbox')).toBeVisible();
    //await page.getByRole('combobox', { name: 'Search for a profile member...' }).press('Enter');
    //await page.getByRole('button', { name: 'Select' }).click();
    await page.getByRole('button', { name: 'Apply Changes' }).click();
    await page.locator('#Guarantee-Type').click();
await page.pause();
}
);