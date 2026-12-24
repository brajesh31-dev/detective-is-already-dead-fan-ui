'use strict';
const assert=require('node:assert/strict');
module.exports={name:"clue-cards",run:async(page,downloadFile)=>{
await page.locator('#reveal').click();assert.equal(await page.locator('#answer').textContent(),'Green');await page.locator('#next').click();await page.locator('#reveal').click();assert.equal(await page.locator('#summary').textContent(),'2/3 REVEALED');
}};
