'use strict';
const assert=require('node:assert/strict');
module.exports={name:"library-club-roster",run:async(page,downloadFile)=>{
await page.locator('#assign').click();await page.locator('#person').selectOption('Nagisa');await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'1 ASSIGNED');await page.locator('#role').selectOption('Reader');await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'2 ASSIGNED');
}};
