'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-bunting",run:async(page,downloadFile)=>{
await page.locator('#count').fill('9');assert.equal(await page.locator('#bunting polygon').count(),9);await page.locator('#color').fill('#ffcc88');assert.equal(await page.locator('#bunting polygon').nth(1).getAttribute('fill'),'#ffcc88');
}};
