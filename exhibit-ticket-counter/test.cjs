'use strict';
const assert=require('node:assert/strict');
module.exports={name:"exhibit-ticket-counter",run:async(page,downloadFile)=>{
await page.locator('#reserve').click();await page.locator('#reserve').click();assert.equal(await page.locator('#summary').textContent(),'6 AVAILABLE');await page.locator('#release').click();assert.equal(await page.locator('#count').textContent(),'1/8 tickets');
}};
