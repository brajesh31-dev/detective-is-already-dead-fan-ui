'use strict';
const assert=require('node:assert/strict');
module.exports={name:"color-token-sort",run:async(page,downloadFile)=>{
await page.locator('#sort').click();await page.locator('#token').selectOption('Teal');await page.locator('#bin').selectOption('Cool');await page.locator('#sort').click();await page.locator('#check').click();assert.equal(await page.locator('#status').textContent(),'2/6 match');
}};
