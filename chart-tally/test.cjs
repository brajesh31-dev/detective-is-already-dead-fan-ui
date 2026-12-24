'use strict';
const assert=require('node:assert/strict');
module.exports={name:"chart-tally",run:async(page,downloadFile)=>{
await page.locator('#a').fill('10');assert.equal(await page.locator('#summary').textContent(),'19 TOKENS');assert.match(await page.locator('#bars .card').first().textContent(),/Folio · 10/);
}};
