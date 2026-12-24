'use strict';
const assert=require('node:assert/strict');
module.exports={name:"stationery-stock",run:async(page,downloadFile)=>{
await page.locator('#reserve').click();assert.equal(await page.locator('#summary').textContent(),'18 AVAILABLE');await page.locator('#return').click();assert.equal(await page.locator('#return').isDisabled(),true);
}};
