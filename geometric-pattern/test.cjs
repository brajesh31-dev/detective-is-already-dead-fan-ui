'use strict';
const assert=require('node:assert/strict');
module.exports={name:"geometric-pattern",run:async(page,downloadFile)=>{
await page.locator('#count').fill('8');assert.equal(await page.locator('#pattern rect').count(),8);await page.locator('#color').fill('#88ccaa');assert.equal(await page.locator('#pattern rect').first().getAttribute('fill'),'#88ccaa');
}};
