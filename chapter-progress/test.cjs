'use strict';
const assert=require('node:assert/strict');
module.exports={name:"chapter-progress",run:async(page,downloadFile)=>{
await page.locator('#read').fill('6');assert.equal(await page.locator('#percent').textContent(),'50%');await page.locator('#total').fill('3');assert.equal(await page.locator('#summary').textContent(),'3/3 CHAPTERS');
}};
