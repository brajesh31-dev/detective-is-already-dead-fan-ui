'use strict';
const assert=require('node:assert/strict');
module.exports={name:"cafe-ticket-queue",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#item').selectOption('Tart');await page.locator('#priority').check();await page.locator('#add').click();assert.match(await page.locator('#queue .card').first().textContent(),/Tart/);await page.locator('#serve').click();await page.locator('#undo').click();assert.match(await page.locator('#queue .card').first().textContent(),/Tart/);
}};
