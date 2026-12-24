'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-match",run:async(page,downloadFile)=>{
await page.locator('#match').click();await page.locator('#label').selectOption('Garden');await page.locator('#match').click();assert.equal(await page.locator('#summary').textContent(),'1/4 MATCHED');await page.locator('#binding').selectOption('Teal');await page.locator('#match').click();await page.locator('#check').click();assert.equal(await page.locator('#status').textContent(),'2/4 correct');
}};
