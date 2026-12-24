'use strict';
const assert=require('node:assert/strict');
module.exports={name:"token-receipt",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#total').textContent(),'4 tokens');assert.equal(JSON.parse(await downloadFile('Export receipt','token-receipt.json'))[0].count,2);
}};
