'use strict';
const assert=require('node:assert/strict');
module.exports={name:"gallery-frames",run:async(page,downloadFile)=>{
await page.locator('#mat').selectOption('amber');await page.locator('#apply').click();assert.equal(await page.locator('#frames .frame').first().getAttribute('data-mat'),'amber');await page.locator('#swap').click();assert.equal(await page.locator('#frames .frame').nth(1).textContent(),'Folio');
}};
