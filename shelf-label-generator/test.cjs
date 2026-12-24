'use strict';
const assert=require('node:assert/strict');
module.exports={name:"shelf-label-generator",run:async(page,downloadFile)=>{
await page.locator('#start').fill('100');await page.locator('#count').fill('6');assert.equal(await page.locator('#labels .card').count(),6);assert.equal(await page.locator('#labels .card').first().textContent(),'LIB-100');
}};
