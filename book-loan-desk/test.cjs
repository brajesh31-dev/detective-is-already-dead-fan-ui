'use strict';
const assert=require('node:assert/strict');
module.exports={name:"book-loan-desk",run:async(page,downloadFile)=>{
await page.locator('#lend').click();await page.locator('#lend').click();assert.equal(await page.locator('#summary').textContent(),'1 LOANS');await page.getByRole('button',{name:'Return Silver puzzle'}).click();assert.equal(await page.locator('#summary').textContent(),'0 LOANS');
}};
