'use strict';
const assert=require('node:assert/strict');
module.exports={name:"cafe-menu",run:async(page,downloadFile)=>{
await page.locator('#group').selectOption("Pastry");assert.equal(await page.locator('#summary').textContent(),'2 RECORDS');await page.locator('#search').fill("berry");assert.equal(await page.locator('#summary').textContent(),'1 RECORDS');
}};
